import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import ElementAction from "../../Editor/Components/ElementAction";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";

export default function InputElement({element, mainsection=null}){
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const params = useSnapshot(queryParamsStore)
    const {selectedelement, mediaquery} = params?.state
    const updateQueryParams = useUpdateQueryParams();
    const isActive = element && element?.id === selectedelement
    const {styles, mobileStyles} = element;
    const isMobile = mediaquery === 'mobile'
    const handleClick = ()=> { 
        updateQueryParams({
          editortab: 'element',
          selectedelement: element.id, 
          sectionid:mainsection ? mainsection : element.section_id,
          subsection: mainsection ? element.section_id : null
        });
    } 

    const inputstyles = {
        backgroundColor:styles.background,
        color: styles.color,
        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px',
        borderRadius: isMobile || !isDesktop ? (mobileStyles.borderRadius ?? '0') + 'px' : (styles.borderRadius ?? '0') + 'px',
        marginBlock: isMobile || !isDesktop ? (mobileStyles.marginBlock ?? '0') + 'rem' : (styles.marginBlock ?? '0') + 'rem',
        width: '100%'

    }


    return(
        <>
            {isActive && (<ElementAction element={element} />)}
            <div >
                {isActive && <span className="bg-blue-500 px-1 py-1 font-text text-sm">{element.type}</span>}
                <div 
                    className={cn('hover:ring-1 hover:ring-blue-500', isActive && ' ring-1 ring-blue-500 p-2')}
                    onClick={(e)=> {
                        e.stopPropagation();
                        handleClick()
                    }} 
                >
                    <input readOnly style={inputstyles} />
                </div>
                
            </div>
        </>  
    )
}