import TextElement from "./text-element";
import { queryParamsStore } from "@/stores/queryParamsStore";
import MediaComponent from "../../Components/MediaComponent";
import { insertSubsection } from "@/db/dbPost";
import ClickSubsection from "./ClickSubsection";
import { useSnapshot } from "valtio";
import { useDisclosure, useSetState } from "@mantine/hooks";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react";
import { Label } from "@/components/ui/label";
import Notiflix from "notiflix";
import { IconPlus, IconPhoto } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import Submitbtn from "@/components/reusable/submitbtn";
import axios from "@/lib/axios";
import { ImagePickerModal } from "../../Editor/Components/ImagePickerModal";


export default function Gallery({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = section
    const pictures = section.section_subsections;
    const maxWidth=isMobile ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem'
    
    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
  

    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap:isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }

    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }

   
    return(
        <>
            <div className="flex items-center justify-center py-4">
                <AddPicture picture={pictures[0]} number={pictures.length + 1} />
            </div>  
           <section style={{backgroundColor:styles.bg_color, paddingBlock, paddingInline}}>
                <div style={{maxWidth, marginInline:'auto'}}>
                    <div style={sectionStyles}>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))} 
                        <div style={gridStyles}>
                            {pictures.map((picture, index)=> {
                                const element = picture.section_elements.find((pic)=> pic.type === 'media')
                                const texts = picture.section_elements.filter((el)=> el.type === 'text')
                                const gridColumn = isMobile ? (picture.mobileStyles.gridColumn ? picture.mobileStyles.gridColumn : 1) : (picture.styles.gridColumn ? picture.styles.gridColumn : 1)
                                const alignItems = isMobile ? picture.mobileStyles.alignItems ?? 'start' : picture.styles.alignItems ?? 'start'
                                const cardHeight = isMobile ? (picture.mobileStyles.height ?? '35') + 'vh'  : (picture.styles.height ?? '45') + 'vh';
                                    
                                const cardStyles = {
                                    display:'flex', 
                                    gridColumn: `span ${gridColumn} / span  ${gridColumn}`,
                                    flexDirection:isMobile ? picture.mobileStyles.flexDirection ?? 'row' : picture.styles.flexDirection ?? 'row',
                                    gap:isMobile ? (picture.mobileStyles.gap ?? '1') + 'rem' : (picture.styles.gap ?? '1') + 'rem',
                                    paddingBlock:isMobile ? (picture.mobileStyles.paddingBlock ?? '1') + 'rem' : (picture.styles.paddingBlock ?? '1' )+ 'rem' , 
                                    paddingInline:isMobile ? (picture.mobileStyles. paddingInline ?? '1') + 'rem' : (picture.styles. paddingInline ?? '1') + 'rem',
                                    backgroundColor:picture.styles.bg_color,
                                    height:cardHeight,
                                    borderRadius:  isMobile ? (picture.mobileStyles.borderRadius ?? '0') + 'px'  : (picture.styles.borderRadius ?? '0' )+ 'px' ,
                                }
                                return(
                                    <ClickSubsection key={index} id={section.id} subsectionid={picture.id} >
                                        <div style={cardStyles}>
                                            <MediaComponent element={element} mainsection={section.id} />
                                            {texts.map((text)=> (
                                                <TextElement element={text} mainsection={section.id} />
                                            ))}
                                        </div> 
                                    </ClickSubsection>
                                ) 
                            })}
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-center py-4">
                    <AddPicture picture={pictures[0]} number={pictures.length + 1} />
                </div>
            </section> 

        </>
    )
}

const AddPicture = ({picture, number})=> {
    const params = useSnapshot(queryParamsStore)
    const {siteid, sectionid, page} = params?.state
    const [open, handlers] = useDisclosure(false);
    const [item, setItem] = useSetState({img:null, description:''})
    const [loading, setLoading] = useState(false)
    const text = picture.section_elements.find(element => element.type === 'text' )
    const handleSetPic = (value)=> {
        const pic = value.file_path ? value.file_path : value
        setItem({img: pic})
    }
    const uploadPicture = async()=> {
            try{
                
                setLoading(true)
                const hasText = item.description.length >= 1;
                const sendParams = {
                    page_id:page, 
                    section_id:sectionid,
                    type:'custom',
                    elements: hasText ?  [
                        {
                            data: {alt:item.description + 'Picture', url:item.img, link:'', type:'image', filetype:'picture'},
                            type:'media',
                            position:1,
                            content:null,
                        },
                        {
                            data: {text:item.description, style:'p'},
                            type:'text',
                            position:2,
                            content:null,
                            styles:text.styles,
                            mobileStyles:text.mobileStyles
                        }
                    ] : 
                    [
                        {
                            data: {alt:item.description + 'Picture', url:item.img, link:'', type:'image', filetype:'picture'},
                            type:'media',
                            position:1,
                            content:null,
                        },
                    ]
                }
                const url = `/api/v2/create/subsection/${siteid}`;
                const {data} = await axios.post(url, sendParams)
                console.log(data);
                if(data.code === 3){
                    setLoading(false)
                    Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                }else{
                    const newSection = await insertSubsection(data.data);
                    setItem({img:null, link:null})
                    Notiflix.Notify.success(`Logo added successfully`, {position:'center-top'})
                    setLoading(false) 
                    handlers.toggle()
                }
    
            }catch(error){
                console.log(error)
            }
        }

    return(
        <>
        <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
               <Button 
                    type="button" 
                    onClick={(e)=> {
                        e.stopPropagation(); 
                        handlers.toggle()
                    }} 
                >
                    Add Picture <IconPlus />
                </Button> 
            </DialogTrigger>
            <DialogContent className="sm:max-w-[720px] max-h-[95vh] flex flex-col p-0 gap-0 z-50">
                <DialogHeader className="px-6 py-4 border-b flex-row items-center justify-between">
                    <DialogTitle className="text-base font-semibold">
                       Add a New Picture
                    </DialogTitle>
                </DialogHeader>
                <div className="px-6 py-4">
                    {item.img && <div className="py-4">
                        <img src={item.img} className="w-37.5" />
                    </div>}
                    <ImagePickerModal handleSelect={(file)=> handleSetPic(file)}> 
                        <Button size="lg"><IconPhoto stroke={1.2} />Select Picture</Button>
                    </ImagePickerModal> 
                    <div className="py-6"> 
                        <Label>Picture Description</Label>
                        <Textarea type="text"  value={item.name} onChange={(e)=> setItem({description:e.target.value})} />
                    </div>
                    <br />
                    <Submitbtn text="Add Picture" type="button" btnfn={uploadPicture} loading={loading} />
                </div>
            </DialogContent>
        </Dialog> 
        </>
    )
}