import { cn } from "@/lib/utils"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { useTiptapEditor } from "@/Features/Apps/Blog/Hooks/useTiptapEditor"
import { useDidUpdate } from "@mantine/hooks"
import { updateElementData } from "@/db/dbPost"
import { useState } from "react"
import { useSnapshot } from "valtio"


export default function EditContentElement({id, section_id, content, styles, mobileStyles, data, mainsection=null}){
    const params = useSnapshot(queryParamsStore)
    const {siteid, mediaquery, selectedelement} = params?.state
    const updateQueryParams = useUpdateQueryParams();
    const [text, setText] = useState('<p></p>');
    const editor = useTiptapEditor(content, setText);
    const isActive = id === selectedelement
    const isMobile = mediaquery === 'mobile';
    

    
    const handleClick = ()=> { 
        updateQueryParams({
          editortab: 'element',
          selectedelement: id, 
          sectionid:mainsection ? mainsection : section_id,
          subsection: mainsection ? section_id : null
        });
    }


    const desktopStyles = {
      fontFamily:styles.fontFamily,
      color:styles.color,
      fontSize: isMobile ? mobileStyles ? mobileStyles.fontSize + 'px' : styles.fontSize + 'px' : styles.fontSize + 'px' || '16px',
      background:styles.background,
      paddingBlock: isMobile ? mobileStyles ? mobileStyles.paddingBlock + 'px' : styles.paddingBlock + 'px' : styles.paddingBlock + 'px' || '2px',
      textAlign:styles.textAlign,
      letterSpacing:isMobile ? mobileStyles ? mobileStyles.letterSpacing + 'px' : styles.letterSpacing : styles.letterSpacing + 'px' || 'normal',
      lineHeight:parseInt(isMobile ? mobileStyles ? mobileStyles.lineHeight : styles.lineHeight : styles.lineHeight || '100') + '%',
      overflow:'hidden'
    }

     useDidUpdate(()=> {
        updateElementData(id, {content:text})
        //updateElementContent({sectionid:section_id, elementid:id, newContent:text})
       
     },[text]) 


    return(
        <>
            <div 
                className={cn('hover:ring-1 hover:ring-blue-500', isActive && 'ring-1 ring-blue-500')}
                onClick={(e)=> {
                    e.stopPropagation();
                    handleClick()
                }} 
            >
                {/*
                    isActive ?
                    <div>
                    <div className="bg-white sticky top-0 left-0 right-0">
                        <TiptapToolbar editor={editor} />
                    </div>
                    {content && <TiptapEditorContent editor={editor} />}
                    </div>
                    :
                    <div style={desktopStyles} className="leading-relaxed hover:border border-secondary text" id="text" dangerouslySetInnerHTML={{ __html: content }} />
                */}
            </div>
        </>
    )
}