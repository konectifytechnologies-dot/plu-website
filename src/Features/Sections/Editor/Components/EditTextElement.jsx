import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { queryParamsStore } from '@/stores/queryParamsStore';
import { useSnapshot } from 'valtio';
import { updateElementStyles } from "@/lib/localdbFetch"
import { sectionStore } from "@/stores/sectionStore";

export default function EditableText({element, maxWrapWidth="100%", framed=true}){
    const {sectionid, mediaquery, subsection, selectedelement} = queryParamsStore.state
    const wrapRef = useRef(null);
    const taRef   = useRef(null);
    const [wrapWidth, setWrapWidth] = useState(maxWrapWidth ?? '100%');
    const isMobile = mediaquery === 'mobile'
    const {styles, mobileStyles} = element;

    const elementStyles = {
      display:'block',
      fontFamily:styles.fontFamily,
      color:styles.color,
      fontSize: isMobile ? mobileStyles ? mobileStyles.fontSize + 'px' : styles.fontSize + 'px' : styles.fontSize + 'px' || '16px',
      background:styles.background,
      paddingBlock: isMobile ? mobileStyles ? mobileStyles.paddingBlock + 'px' : styles.paddingBlock + 'px' : styles.paddingBlock + 'px' || '2px',
      paddingInline: isMobile ? mobileStyles ? mobileStyles.paddingInline + 'px' : styles.paddingInline + 'px' : styles.paddingInline + 'px' || '2px',
      marginBlock : isMobile ? (mobileStyles.marginBlock ?? '0' ) + 'px' : (styles.marginBlock ?? '0' ) + 'px',
      textAlign:isMobile ? mobileStyles.textAlign ?? 'left' : styles.textAlign ?? 'left',
      letterSpacing:isMobile ? mobileStyles ? mobileStyles.letterSpacing + 'px' : styles.letterSpacing : styles.letterSpacing + 'px' || 'normal',
      lineHeight:parseInt(isMobile ? mobileStyles ? mobileStyles.lineHeight : styles.lineHeight : styles.lineHeight || '100') + '%',
      width: isMobile ? (mobileStyles.width ?? '100') + '%' : (styles.width ?? '100') + '%',
      marginInline:isMobile ? mobileStyles.marginInline ?? 'initial' : styles.marginInline ?? 'initial', 
      textTransform: isMobile ? (mobileStyles.textTransform ?? 'none') : (styles.textTransform ?? 'none'),
      fontStyle: isMobile ? (mobileStyles.fontStyle ?? 'normal') : (styles.fontStyle ?? 'normal'),
      fontWeight: isMobile ? (mobileStyles.fontWeight ?? 'normal') : (styles.fontWeight ?? 'normal')
    }
    
 

    useLayoutEffect(() => {
        if (maxWrapWidth !== undefined) {
        setWrapWidth(maxWrapWidth);
            return;
        }
        const el = wrapRef.current?.parentElement;
        if (!el) return;
        const ro = new ResizeObserver(() => setWrapWidth(el.clientWidth));
        ro.observe(el);
        setWrapWidth(el.clientWidth);
        return () => ro.disconnect(); 
    }, [maxWrapWidth]);

    const autosize = () => {
        const ta = taRef.current;
        if (!ta) return;
        ta.style.height = 'auto';
        ta.style.height = `${ta.scrollHeight}px`;
    };

    useEffect(()=> {
        autosize()
    },[element,elementStyles, wrapWidth])

    const editorChrome = framed
    ? { border: '1px solid #d9d9d9', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.03)' }
    : { border: 'none' };
    const paddingBlock   = elementStyles.paddingBlock ?? '8px';
    const paddingInline  =  '10px';

    const editElement = async(e) => {
          const el = e.target;
          const start = el.selectionStart;
          const end = el.selectionEnd;
          const data = await updateElementStyles({
              sectionid,
              subsectionid: subsection ? subsection : null,
              elementid: element.id,
              param:'data',
              update: {text: e.target.value}
          })
          console.log(data);
        requestAnimationFrame(() => {
                if (taRef.current) {
                taRef.current.selectionStart = start;
                taRef.current.selectionEnd = end;
                }  
         });  
    } 

    return(
        <>   
    <div
      ref={wrapRef}
      style={{
        //width: '100%',
        marginInline: 'auto', //elementStyles.textAlign === 'center' ? 'auto' : 'initial',
        
      }}
    >
      <textarea
        ref={taRef}
        value={element.data.text}
        placeholder="Edit text..."
        onChange={editElement}
        //className='w-96'
        rows={1}
        wrap="soft"
        //style={elementStyles}
        style={{
          ...elementStyles,
          width: elementStyles.width,
          resize: 'none',
          overflow: 'hidden',
          background: 'transparent',
          paddingBlock: paddingBlock,
          paddingInline: paddingInline,
          borderRadius: 0,
          //...editorChrome,
          whiteSpace: 'pre-wrap', // keep <p>-like wrapping / newlines
        }}
        onInput={autosize}
      />
    </div>
        </>
    )
}