import MediaComponent from "../../Components/MediaComponent"
export default function SingleImage({section}){
    const media = section.section_elements.filter(element => element.type === 'media');
    const picture = media[0];
    const {bg_color, paddingBlock} = section.styles

    return(
        <>
           <div style={{background:bg_color, paddingBlock:`${paddingBlock}px`  }}>
                {media.length >= 1 && 
                    <MediaComponent element={picture}  sectionType={section.section_type}  />
                }
           </div>
        </>
    )
}