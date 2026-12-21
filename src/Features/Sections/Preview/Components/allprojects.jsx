import { useQuery } from "@tanstack/react-query"
import EmptyState from "@/components/placeholders/EmptyList"
import DynamicProjects from "../Variants/ProjectVariants/DynamicProjects"
import axios from "@/lib/axios"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useMediaQuery } from "@mantine/hooks"
import { IconMapPinOff, IconZoomExclamation, IconLocationBroken, IconX, IconPlus } from '@tabler/icons-react';
import TextElement from "./text-element"


export default function AllProjects({section}){
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, siteid, page, sectionid } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const icons = [IconMapPinOff, IconZoomExclamation, IconLocationBroken]
    const { styles, mobileStyles } = section
    const isMobile = mediaquery === 'mobile';
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px'
    const {data:projects, isPending:pending, isLoading:loading} = useQuery({
        queryKey:['WEBSITE_PROJECTS', {id:siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/casestudies/${siteid}`)
            return data;
        },
    });
    const isEmpty = projects?.length < 1;
    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap: isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }

    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }
 
    return(
        <>
    <section>
        <div>
            <div style={{ backgroundColor: styles.bg_color }}>
              <div style={{ maxWidth, marginInline: 'auto', paddingBlock, paddingInline }}>
                <div style={sectionStyles}>
                  <div>
                    {textelements.map((element) => (
                      <TextElement key={element.id} element={element} />
                    ))}
                  </div>
                  <div>
                    {projects && <div>
                         {isEmpty ? 
                         <>
                            <div className="mx-auto flex flex-col gap-2 items-center">
                                <EmptyState title="No tour Packages to show" description="Add tour packages to be displayed" icons={icons} />
                            </div>
                         </>
                         :
                         <div style={gridStyles}>
                            <DynamicProjects section={section} items={projects} />
                         </div>
                        }   
                    </div>}
                    
                  </div>
                </div>
              </div>
            </div>
        </div>
      </section> 
        </>
    )
}