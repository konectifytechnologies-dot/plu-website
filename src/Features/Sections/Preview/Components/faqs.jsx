import { queryParamsStore } from "@/stores/queryParamsStore";
import TextElement from "./text-element";
import ClickSubsection from "./ClickSubsection";
import { useState } from "react";
import { Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger, } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { IconPlus, IconX } from "@tabler/icons-react";
import Notiflix from "notiflix";
import { Label } from "@/components/ui/label";
import { insertSubsection } from "@/db/dbPost";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Submitbtn from "@/components/reusable/submitbtn";
import axios from "@/lib/axios";
import { useSnapshot } from "valtio";
import RearrangeSubsections from "../../Editor/Components/RearrangeSubsections";
import FaqDialog from "../Variants/FAQs/AddFaqDialog";


export default function Faqs({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = section
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const faqs = section.section_subsections;

    const sectionStyles = {
        paddingBlock: isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px',
        gap:isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem', 
        display:'flex',
        flexDirection:isMobile ? (section.mobileStyles.flexDirection ?? 'column') : (section.styles.flexDirection ?? 'row'),
        alignItems: isMobile ? (section.mobileStyles.alignItems ?? 'start') : (section.styles.alignItems ?? 'start'),
        justifyContent: isMobile ? (section.mobileStyles.justifyContent ?? 'normal')  : (section.styles.justifyContent ?? 'normal'),
    }
   
    return(
        <>
        <div className="flex items-center justify-center">
            <FaqDialog faq={faqs[0]} />
            <RearrangeSubsections cards={faqs} title="Re-arrange FAQs" />
        </div>
            <section style={{backgroundColor:styles.bg_color}}>
                <div style={{maxWidth, marginInline:'auto'}}>
                    <div style={sectionStyles}>
                        <div style={{flex:1}}>
                            {textelements.map((element)=> (
                                <TextElement key={element.id} element={element} />
                            ))}
                        </div> 
                        <div style={{flex:1}}>
                                {faqs.map((item) => {
                                    const texts = item.section_elements.filter((el) => el.type === 'text')
                                    const textelements = item.section_elements.filter(element => element.type === 'text');
                                    const height = isMobile ? item.mobileStyles.height + 'vh' || '35vh' : item.styles.height + 'vh' || '35vh';
                                    
                                    const alignItems = isMobile  ? item.mobileStyles.alignItems ?? 'center' : item.styles.alignItems ?? 'center'
                                    const border = item.styles.border ?? false
                                    const borderWidth = item.styles.borderWidth ?? '1' + 'px';
                                    const borderColor  =  (item.styles.borderColor ?? '#121212')
                                    const cardStyles = {
                                                display:'flex', 
                                                backgroundColor:item.styles.bg_color,
                                                flexDirection:isMobile  ? item.mobileStyles.flexDirection ?? 'row' : item.styles.flexDirection ?? 'row',
                                                gap:isMobile ? (item.mobileStyles.gap ?? '1') + 'rem' : (item.styles.gap ?? '1') + 'rem',
                                                paddingBlock:isMobile  ? (item.mobileStyles.paddingBlock ?? '1') + 'px' : (item.styles.paddingBlock ?? '1' )+ 'px' , 
                                                paddingInline:isMobile  ? (item.mobileStyles. paddingInline ?? '1') + 'px' : (item.styles. paddingInline ?? '1') + 'px',
                                                alignItems,
                                                justifyContent:isMobile  ? item.mobileStyles.justifyContent ?? 'normal' : item.styles.justifyContent ?? 'normal',
                                                backgroundColor:item.styles.bg_color,
                                                position: isMobile  ? item.mobileStyles.position ?? 'static' : item.styles.position ?? 'static',
                                                zIndex: isMobile  ? item.mobileStyles.zIndex ?? '0' : item.styles.zIndex ?? '0',
                                                marginTop: (isMobile  ? item.mobileStyles.marginTop ?? '0' : item.styles.marginTop ?? '0') + 'px',
                                                borderRadius:  isMobile  ? (item.mobileStyles.borderRadius ?? '0') + 'px'  : (item.styles.borderRadius ?? '0' )+ 'px' ,
                                                [border] : `${borderWidth}  solid`,
                                                borderColor,
                                                
                                        }
                                    return(
                                        <ClickSubsection key={item.id} id={section.id} subsectionid={item.id}>
                                            <div style={cardStyles}>
                                                <div>
                                                    {textelements.map((element)=> (
                                                        <TextElement key={element.id} mainsection={section.id} element={element} />
                                                    ))}
                                                </div>
                                            </div>
                                        </ClickSubsection>
                                    )
                                })}
                        </div>
                    </div>
                </div>
                            
            </section>
        </>
    )
}

const AddFaq = ({faq})=> {
    const {siteid, page} =  queryParamsStore.state
    const [question, setQuestion] = useState('')
    const [answer, setAnswer] = useState('');
    const [loading, setLoading] = useState(false)
    const handleSave = async()=> {
            setLoading(true)
            const que = faq.section_elements.find((el)=> el.data.style === 'h1')
            const ans = faq.section_elements.find((el)=> el.data.style === 'p')
            const params = {
                page_id: page,
                section_id: faq.section_id,
                type: 'custom',
                elements: [
                    {
                        type:'text',
                        content:null,
                        position:1,
                        data:{
                            ...que.data,
                            text:question
                        },
                        styles:{...que.styles},
                        mobileStyles:{...que.mobileStyles},
    
                    },
                    {
                        type:'text',
                        content:null,
                        position:2,
                        data:{
                            ...ans.data,
                            text:answer
                        },
                        styles:{...ans.styles},
                        mobileStyles:{...ans.mobileStyles},

                    },
    
                ]
            }
            const url = `/api/v2/create/subsection/${siteid}`
            const {data} = await axios.post(url, params);
             console.log(data);           
            if(data.code === 3){
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                const newSection = await insertSubsection(data.data);
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setAnswer('')
                setQuestion('')
                setLoading(false) 
            }
        }
    return(
        <> 
            <Dialog>
                        <DialogTrigger asChild>
                            <Button size="lg"><IconPlus stroke={1.2} />Add Faq</Button>
                        </DialogTrigger>
                        <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                            <DialogHeader className="contents space-y-0 text-left">
                            <DialogTitle className="border-b px-6 py-4 text-base">
                                Create Album
                            </DialogTitle>
                            <div className="overflow-y-auto">
                                <DialogDescription asChild>
                                <div className="px-6 py-4">
                                    <div>
                                        <Label>FAQ Question</Label>
                                        <Input type="text" value={question} onChange={(e)=> setQuestion(e.target.value)} />
                                    </div>
                                    <div className="py-4">
                                        <Label>FAQ answer</Label>
                                        <Textarea value={answer} onChange={(e)=> setAnswer(e.target.value)} />
                                    </div>
                                    
                                </div>
                                </DialogDescription>
                                <DialogFooter className="px-6 pb-6 sm:justify-between">
                                <DialogClose asChild>
                                    <Button type="button" variant="destructive"><IconX />Cancel</Button>
                                </DialogClose>
                                <Submitbtn type="button" text="Create FAQ" loading={loading} btnfn={handleSave} />
                                </DialogFooter>
                            </div>
                            </DialogHeader>
                        </DialogContent>
            </Dialog>
        </>
    )
}