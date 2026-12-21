import { useQuery } from "@tanstack/react-query"
import TextElement from "./text-element"
import { updateTextElement } from "@/lib/utilFns"
import { useMediaQuery } from "@mantine/hooks";
import { queryParamsStore } from "@/stores/queryParamsStore";
import HoverBtn from "@/components/ui/hoverbtn";
import MediaComponent from "../../Components/MediaComponent";
import ClickSubsection from "./ClickSubsection";
import { Separator } from "@/components/ui/separator";
import DeleteItems from "@/components/Form/DeleteItems";
import AddSubcategory from "@/Features/Apps/Shop/Components/Subcategories/AddSubcategory";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";

export default function SubcategoryListSection({section}){
    const template = section.section_subsections[0];
    const params = useSnapshot(queryParamsStore);
    const {sectionid, mediaquery, siteid, page, count, search_query} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
    const textelements = section.section_elements.filter(element => element.type === 'text');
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



    const {data:subcategories, isPending, isLoading, isError, error} = useQuery({
        queryKey:['subcategories', {id:siteid, page:1,term:null, category:null}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/subcategories/shop/${siteid}?category=null&query=null&page=1`)
            return data;
        },
    });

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
                        {/*subcategories && (
                            <>
                                {subcategories.data.map((sub)=> (<SubcategoryCard key={sub.id} section={section} template={template} card={sub} />))}
                                
                            </>
                        )*/}
                    </div>
                </div>
            </section>
        </>
    )
}

const SubcategoryCard = ({section, template, card}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, siteid, editortab} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements.find(element => element.data.type === 'title');;
    const subtitle = template.section_elements.find(element => element.data.type === 'subtitle');
    const button = template.section_elements.find(element => element.type === 'button');
    const media = template.section_elements.find(element => element.type === 'media' )
    const query = ['subcategories', {id:siteid, page:1,term:null, category:null}]

    const image = {
        id:media.id,
        content:null,
        section_id:template.id,
        mobileStyles:media.mobileStyles,
        styles:media.styles,
        type:'media',
        data: {url:card.picture, alt:media.data.alt, link:'', filetype:media.data.filetype}
    }
    const setHeight = editortab === 'section';
    const height = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '35vh';
    const border = template.styles.border ?? false
    const borderWidth = template.styles.borderWidth ?? '1' + 'px';
    const borderColor  =  (template.styles.borderColor ?? '#121212')
    const cardStyles = {
        display:'flex', 
        backgroundColor:template.styles.bg_color,
        flexDirection:isMobile || !isDesktop ? template.mobileStyles.flexDirection ?? 'row' : template.styles.flexDirection ?? 'row',
        gap:isMobile ? (template.mobileStyles.gap ?? '1') + 'rem' : (template.styles.gap ?? '1') + 'rem',
        paddingBlock:isMobile || !isDesktop ? (template.mobileStyles.paddingBlock ?? '1') + 'px' : (template.styles.paddingBlock ?? '1' )+ 'px' , 
        paddingInline:isMobile || !isDesktop ? (template.mobileStyles. paddingInline ?? '1') + 'px' : (template.styles. paddingInline ?? '1') + 'px',
        alignItems : isMobile  || !isDesktop? template.mobileStyles.alignItems ?? 'center' : template.styles.alignItems ?? 'center',
        justifyContent:isMobile || !isDesktop ? template.mobileStyles.justifyContent ?? 'normal' : template.styles.justifyContent ?? 'normal',
        backgroundColor:template.styles.bg_color,
        marginTop: (isMobile || !isDesktop ? template.mobileStyles.marginTop ?? '0' : template.styles.marginTop ?? '0') + 'px',
        borderRadius:  isMobile  || !isDesktop? (template.mobileStyles.borderRadius ?? '0') + 'px'  : (template.styles.borderRadius ?? '0' )+ 'px' ,
        height:setHeight ? 'fit-content' : 'auto', 
        maxHeight:height,
        minHeight:height,
        [border] : `${borderWidth}  solid`,
        borderColor,                           
    }
    const btn = {
        ...button,
        data: {...button.data, text:`${button.data.text} ${card.name}`}
    }
     const url = '/api/shop/delete/subcategories';
    return(
        <>
            <div>
                <ClickSubsection  id={template.section_id} subsectionid={template.id}>
                    <div style={cardStyles}>
                        {media && <div><MediaComponent element={image} mainsection={template.section_id} /></div>}
                        <div>
                            {title && <TextElement mainsection={template.section_id} element={updateTextElement(title, card.name)} />}
                           {<HoverBtn  {...btn} mainsection={template.section_id} />}
                        </div>                      
                    </div>
                </ClickSubsection>
                <Separator className="my-2" />
                <div className="flex items-center gap-2">
                    <Addnew text="Edit Subcategory" title="Edit Subcategory" ><AddSubcategory initialData={card} /></Addnew>
                    <DeleteItems btn={true} title="Categories" text="Are you sure you want to delete this category" ids={[card.id]} url={url} />
                </div> 
            </div> 
        </>
    )
}