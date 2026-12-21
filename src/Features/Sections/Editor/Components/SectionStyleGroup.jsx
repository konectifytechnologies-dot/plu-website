import { useCallback, useEffect, useMemo, useRef, useState, startTransition} from "react";
import NumericField from "./NumericField";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { sectionStore } from "@/stores/sectionsStore";
import { updateSectionStyles, updateSubsectionStylesBulk } from "@/lib/localdbFetch";
import { useSnapshot } from "valtio";


export default function SectionStyleGroup({fields, min=0, max=512, suffix='px', step=1}){
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, subsection, sectionid } = params?.state;
    const isMobile = mediaquery === "mobile";
    const styleKey = isMobile ? "mobileStyles" : "styles";
    const snap = useSnapshot(sectionStore)
    const sections = snap?.sections || [];
    const section = sections.find((sec) => sec?.id === sectionid);
    const target = subsection && section?.section_subsections
    ? section.section_subsections.find((sec) => sec?.id === subsection)
    : section;
    //const target = sectionStore.sections.find((s)=> s.id === sectionid);
  
 
    const clamp = (n, min = 0, max = 512) => Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0));


    const [values, setValues] = useState(null);
    const [pending, setPending] = useState(false);

   useEffect(()=> {
    if(target){
        const s = target?.[styleKey] ?? {};
        const toInt = (v)=> clamp(parseInt(v ?? "0", 10) || 0, min, max);
        const initial = Object.fromEntries(fields.map(f => [f.label, toInt(s[f.label])]))

        setValues(initial)
    }
   },[mediaquery, target, sectionid])

    const debouncedSave = async(nextValues)=> {
        const param = isMobile ? 'mobileStyles' : 'styles';
        const patch = Object.fromEntries(
            fields.map(({label})=> [label, String(clamp(nextValues[label], min, max))])
        )
        
         if(target){
           const data = subsection ? await updateSubsectionStylesBulk({sectionid, param, update:patch})
                                    : await updateSectionStyles({sectionid, subsectionid:null, param, update:patch})
            console.log(param)
        }
    }

    const setField = useCallback((label, n) => {
        setValues((prev) => {
        const next = { ...prev, [label]: clamp(n, min, max) };
        //debouncedSave(next);
        return next;
        });
    }, [section]);

    const inc = useCallback((label) => {
        setValues(async(prev) => {
        const next = { ...prev, [label]: clamp(prev[label] + step, min, max) };
        subsection ? await updateSubsectionStylesBulk({sectionid, param:styleKey, update:next})
                                    : await updateSectionStyles({sectionid, subsectionid:null, param:styleKey, update:next})
        //debouncedSave(next);
        return next;
        });
    }, [min, max, section]);

  const dec = useCallback((label) => {
    setValues((prev) => {
      const next = { ...prev, [label]: clamp(prev[label] - step, min, max) };
      debouncedSave(next);
      return next;
    });
  }, [step, min, max]);

  return(
    <>
         {values && <div className="flex flex-col gap-2">
             {fields.map(({ label, title }) => (
                <NumericField
                    key={label}
                    title={title}
                    value={values[label]}
                    onChange={(n) => setField(label, n)}
                    onInc={() => inc(label)}
                    onDec={() => dec(label)}
                    pending={false}
                    step={step}
                    min={min}
                    max={max}
                    suffix={suffix}
                />
            ))}
         </div>}
    </>
  )
}