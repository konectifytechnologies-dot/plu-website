import { queryParamsStore } from "@/stores/queryParamsStore"
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { cn } from "@/lib/utils";
import { useSnapshot } from "valtio";

export default function TagList({element, mainsection=null, list}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, selectedelement} = params?.state
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = element;
    const updateQueryParams = useUpdateQueryParams();
    const isActive = element.id === selectedelement
        const handleClick = ()=> { 
            updateQueryParams({
              editortab: 'element',
              selectedelement: element.id, 
              sectionid:mainsection ? mainsection : element.section_id,
              subsection: mainsection ? element.section_id : null
            }); 
        }


    const elementStyles = {
        display:'grid',
        gridTemplateColumns : `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile ? (mobileStyles.gap ?? '2' ) +'px' : (styles.gap ?? '1' ) + 'px',
        paddingBlock: isMobile ? (mobileStyles.paddingBlock ?? '2') + 'px'  : (styles.paddingBlock ?? '2') + 'px',
        fontSize: isMobile ? (mobileStyles.fontSize ?? '14') + 'px' : (styles.fontSize ?? '16') + 'px',
        marginBlock: isMobile ? (mobileStyles.marginBlock ?? '0') + 'rem' : (styles.marginBlock ?? '0') + 'rem'
        
    }
    
   
    return(
        <div 
            className={cn("hover:ring-1 hover:ring-blue-500 hover:p-2 cursor-grab transition-all ease-in-out delay-150", isActive && 'ring-1 ring-blue-500 p-2')}
            onClick={(e)=> {
                e.stopPropagation(); 
                handleClick()
            }} 
        >
            <ul style={elementStyles}>
                {list.map((li, index)=> ( 
                    <li 
                        key={index} 
                        className="px-2 py-1 rounded-md align-center flex items-center justify-center"
                        style={{backgroundColor:styles.background, color:styles.color}}
                    >
                        {li}
                    </li>
                ))}
            </ul>
        </div>
    )
}