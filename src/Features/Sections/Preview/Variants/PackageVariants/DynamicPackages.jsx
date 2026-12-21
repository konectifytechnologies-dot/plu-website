import HoverBtn from "@/components/ui/hoverbtn";
import { queryParamsStore } from "@/stores/queryParamsStore";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import TextElement from "../../Components/text-element";
import PackageList from "./PackageList";
import ClickSubsection from "../../Components/ClickSubsection";
import { useSnapshot } from "valtio";

const DynamicPackages = ({ section }) => {
    const variants = {
        PackagesOne,
        PackagesTwo,
    }
    if (section.section_variant === null) {
        return <PackagesOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];

    return <RenderComponent section={section} />
}

const PackagesOne = ({ section }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const packages = section.section_subsections;
    const { styles, mobileStyles } = section
    const isMobile = mediaquery === 'mobile';

    const sectionStyles = {
        background: styles.bg_color,
        type: styles.type,
        opacity: styles.opacity,
        imgurl: styles.imgurl,
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        columns: isMobile ? mobileStyles.gridCols || '1' : styles.gridCols || '3',
        gap: isMobile ? mobileStyles.gap || '1' : styles.gap || '3',
        paddingBlock: isMobile ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px'
    }

    return (
        <>
            {packages &&
                <div className={`grid grid-cols-${sectionStyles.columns} gap-${sectionStyles.gap}`} >
                    {packages.map((item) => {
                        const textelements = item.section_elements.filter(element => ['text', 'price'].includes(element.type));
                        const media = item.section_elements.filter(element => element.type === 'media');
                        const buttons = item.section_elements.filter(element => element.type === 'button');
                        const list = item.section_elements.find(el => el.type === 'listItems');
                        const image = media[0];
                        const { bg_color, opacity, imgurl, borderRadius, paddingInline, alignItems, paddingBlock } = item.styles
                        const cardHeight = isMobile ? item.mobileStyles.height + 'vh' || '35vh' : item.styles.height + 'vh' || '45vh';
                        return (
                            <ClickSubsection key={item.id} id={section.id} subsectionid={item.id} >
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        paddingBlock: paddingBlock + 'px' || '4px',
                                        paddingInline: paddingInline + 'px' || '4px',
                                        alignItems,
                                        background: bg_color,
                                        height: 'auto',
                                        maxHeight: cardHeight,
                                        minHeight: cardHeight,
                                        borderRadius: borderRadius + 'px'
                                    }}
                                >
                                    <div class="flex flex-col justify-between p-6 border-b border-gray-200">
                                        {item.featured && <p className="bg-green-200 text-sm rounded-sm my-2 px-2 py-1 w-fit font-title" >{item.tag}</p>}
                                        {media.length >= 1 && <MediaComponent element={image} mainsection={section.id} />}
                                        {textelements.map((element) => (
                                            <TextElement key={element.id} element={element} mainsection={section.id} />
                                        ))}
                                        <div>
                                            {buttons.length >= 1 && (
                                                <>{buttons.map((btn) => (
                                                    <HoverBtn key={btn.id} {...btn} mainsection={section.id} />
                                                ))}</>
                                            )}
                                        </div>
                                    </div>
                                    {list && <PackageList list={list} mainsection={section.id} />}
                                </div>
                            </ClickSubsection>
                        )
                    })}
                </div>
            }
        </>
    )
}

const PackagesTwo = ({ packages }) => {
    return (
        <div>

        </div>
    )
}

export default DynamicPackages