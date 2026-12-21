import { useMediaQuery } from "@mantine/hooks";
import { queryParamsStore } from "@/stores/queryParamsStore";
import TextElement from "./text-element";
import ClickSubsection from "./ClickSubsection";
import HoverBtn from "@/components/ui/hoverbtn";
import InputElement from "./inputElement";
import { useSnapshot } from "valtio";

export default function PropertiesFilter({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, editortab } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
    const maxWidth=isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap:isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }
    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }
    return(
        <>
            <section style={{backgroundColor:styles.bg_color}}>
                <div style={{maxWidth, marginInline:'auto', paddingBlock, paddingInline  }}>
                    <div>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))} 
                    </div>
                    <div style={gridStyles}>
                        {cards.map((card, index)=> {
                            const textelements = card.section_elements.filter(element => element.type === 'text');
                            const input = card.section_elements.find(element => element.type === 'input');
                            const button = card.section_elements.find(element => element.type === 'button');
                            const alignItems = isMobile  || !isDesktop? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center'
                            const paddingBlock = isMobile || !isDesktop ? (card.mobileStyles.paddingBlock ?? '0') + 'px' : (card.styles.paddingBlock ?? '0') + 'px'
                            return(
                                <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                    <div style={{paddingBlock}}>
                                        <div>
                                            {textelements.map((element)=> (
                                                <TextElement key={element.id} mainsection={section.id} element={element} />
                                            ))}
                                            <div>
                                                {input && (<InputElement element={input} mainsection={section.id} />) }
                                            </div>
                                            {button && <HoverBtn {...button} mainsection={section.id}  />}
                                        </div>
                                    </div>
                                </ClickSubsection>
                            )
                        })}
                    </div>
                </div>
            </section>
        </>
    )
}