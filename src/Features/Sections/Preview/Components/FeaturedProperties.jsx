import { queryParamsStore } from "@/stores/queryParamsStore";
import EmptyState from "@/components/placeholders/EmptyList";
import { IconMapPinOff, IconZoomExclamation, IconLocationBroken, IconX, IconPlus } from '@tabler/icons-react';
import { useQueryClient, useQuery } from "@tanstack/react-query";
import DynamicPropertiesCards from "../Variants/CardList/PropertiesCardsList";
import AddPropertiesToSections from "@/Features/Apps/Properties/Components/AddPropertiesToSection";
import TextElement from "./text-element";
import { useMediaQuery } from "@mantine/hooks";
import HoverBtn from "@/components/ui/hoverbtn";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";


export default function FeaturedProperties({ section }) {
    const params = useSnapshot(queryParamsStore)
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const { mediaquery, sectionid } = params?.state
    const template = section.section_subsections[0];
    const icons = [IconMapPinOff, IconZoomExclamation, IconLocationBroken]
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const button = section.section_elements.find(element => element.type === 'button');
    const isMobile = mediaquery === 'mobile';
    const { styles, mobileStyles } = section;
    const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px'


    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }

    const { data: properties, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['SECTION_PROPERTIES', { id: section.id }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/section/properties/${section.id}`)
            return data;
        },
        //refetchInterval: intervalMs
    });
    const isEmpty = properties?.length < 1;

    return (
        <>
            <section>
                {
                    <div className="flex items-center justify-center py-4 gap-4">
                        <AddPropertiesToSections section={section} />
                    </div>
                }
                <div>
                    {isEmpty ?
                        <div className="mx-auto flex flex-col gap-2 items-center">
                            <EmptyState title="No Locations to show" description="Add a location to be displayed" icons={icons} />
                            <AddPropertiesToSections />
                        </div>
                        :
                        <div style={{ backgroundColor: styles.bg_color }}>
                            <div style={{ maxWidth, marginInline: 'auto', paddingBlock, paddingInline }}>
                                <div className="flex justify-between items-center">
                                    <div>
                                        {textelements.map((element) => (
                                            <TextElement key={element.id} element={element} />
                                        ))}
                                    </div>
                                    <div><HoverBtn {...button} /></div>
                                </div>
                                <div style={gridStyles}>
                                    {properties && <DynamicPropertiesCards section={section} items={properties} />}
                                </div>
                            </div>
                        </div>
                    }
                </div>

                <div className="flex items-center justify-center py-4">
                </div>
            </section>
        </>
    )
} 
