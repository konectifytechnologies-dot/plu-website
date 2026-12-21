import { getResponsiveStyleValue } from "@/lib/utilFns";
import TextElement from "./text-element";
import MediaComponent from "../../Components/MediaComponent";
import CustomCheckBox from "@/components/reusable/customcheckbox";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";

 export default function SplashScreenBanner({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section;
    const {bg_color, type, opacity, alignItems, height, paddingBlock, imgurl} = styles
    const isDesktop = mediaquery === 'desktop';
    const sectionHeight = getResponsiveStyleValue(isDesktop, styles.height, mobileStyles? mobileStyles.height : '45', '65', '45');

   
    return(
        <>
        <section style={{height:sectionHeight + 'vh'}} className="relative w-full overflow-hidden">
            {type === 'image' && 
                <img
                    src={imgurl || 'https://disqav.s3.eu-west-1.amazonaws.com/disqav/placeholder.jpg'}
                    alt="Background image"
                    className="absolute w-full h-full object-cover"
                />

            }
            <div  style={{background:bg_color, opacity}} className="absolute inset-0" />
            <div className="absolute top-0 right-0 left-0 bottom-0 z-10">
                <div style={{height:sectionHeight + 'vh'}} className="flex flex-col justify-center items-center w-full mx-auto">
                    {media.length >= 1 && 
                    <>
                        {media.map((img, index)=> (
                            <MediaComponent key={index} element={img} sectionType={section.section_type} className="w-64"  />
                        ))}
                    </>}
                        <label htmlFor="verification" className="flex items-center gap-2">
                            <div>
                                {textelements.map((element)=> (
                                    <div key={element.id}>{<TextElement element={element} />}</div>
                                ))}
                            </div> 
                            <CustomCheckBox color={textelements[0].styles.color} borderColor={textelements[0].styles.color} />
                        </label>
                    <div>

                    </div>
                </div>
            </div>
        </section>
        

        </>
    )
 }