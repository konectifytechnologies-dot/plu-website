import { cn } from "@/lib/utils"
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { queryParamsStore } from "@/stores/queryParamsStore"
import ElementAction from "../Editor/Components/ElementAction"


export default function LogoElement({element,  mainsection=null, className}){
    const params = queryParamsStore.state
    const {selectedelement, mediaquery } = params;
    const {url, mobileUrl, filetype, videourl} = element.data;
    const isActive = element.id === selectedelement;
    const {paddingBlock, height, position, rounded,  background} = element.styles;
    const isMobile = mediaquery === 'mobile';
    const updateQueryParams = useUpdateQueryParams();

    

    if(!element || element === undefined){
      return null
    }

    const picWidth = isMobile
  ? (element.mobileStyles?.width ? element.mobileStyles.width + 'px' : '60px')
  : (element.styles?.width ? element.styles.width + 'px' : '65px');


    const handleClick = ()=> { 
        updateQueryParams({
          editortab: 'media',
          selectedelement: element.id, 
          sectionid:mainsection ? mainsection : element.section_id,
          subsection: mainsection ? element.section_id : null,
          //sidebartab:'uploads',
          //isOpen:true
        });  
    }
    
    
    return(
      <>
        <div 
          className={cn(
            "w-full hover:border hover:ring-blue-500 hover:p-2 cursor-grab transition-all ease-in-out delay-150", 
            isActive && 'ring-1 ring-blue-500 p-2')} 
          onClick={(e)=> {
            e.stopPropagation();
            handleClick()
          }}  
        >
          <div>{isActive && (<ElementAction element={element} />)} </div> 
          <img src={url} style={{width:picWidth}} />                      
        </div>
      </>
    )
}