import { useEffect, useState, useRef } from "react";
import { useEditor, EditorContent, Editor } from "@tiptap/react";
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import { TextStyle } from "@tiptap/extension-text-style";
import Color from '@tiptap/extension-color';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import { IconBold, IconItalic, IconList, IconLink,  } from "@tabler/icons-react";
import { Toggle } from "@/components/ui/toggle";
import { FloatingMenu } from '@tiptap/react/menus'
import FontFamily from "@tiptap/extension-font-family";
import { useDidUpdate } from '@mantine/hooks';
import { useSnapshot } from "valtio";
import Heading from "@tiptap/extension-heading";
import Text from "@tiptap/extension-text";
import { sectionStore } from "@/stores/sectionStore";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuGroup, DropdownMenuTrigger} from '@/components/tiptap-ui-primitive/dropdown-menu';
import { Input } from "@/components/ui/input";
import { useSessionStorage } from "@mantine/hooks";
import axios from "@/lib/axios";
import useQueryParams from "@/hooks/useSearchParams";






export function useTiptapEditor(initialContent,onChange, placeholder="Start Writing") {
    const {params} = useQueryParams()
    const queryClient = useQueryClient()
    const [font, setFont] = useState(null)
    const [value, setValue] = useSessionStorage({
        key: `editor-font-${params?.siteid}`,
        defaultValue: '',
    });

  

      

    const {data:fonts, isPending, isLoading, isError, error} = useQuery({
          queryKey:['WEBSITE_FONTS', {id:params?.siteid}], 
          queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/fonts/${params?.siteid}`)
            return data;
          },
          initialData:()=>{
            return queryClient.getQueryData(['WEBSITE_FONTS', {id:params?.siteid}]);
          }
    }); 
    useEffect(()=> {
      if(fonts){
        const textfont = fonts.find(font => font.for === 'text')
        const headerfont = fonts.find(font => font.for === 'headers');
        setFont(textfont.font_name)
        setValue(textfont.font_name)
      }
    },[fonts])

    const defaultFont = value?.textFont || ''

    const hasSetFont = useRef(false)

    const editor = useEditor({
      extensions: [
        StarterKit,
        Underline,
        Link.configure({ openOnClick: false }),
        TextStyle,
        Text,
        Heading.configure({
          levels:[1,2,3,4,5,6]
        }),
        FontFamily.configure({
            types: ['textStyle'],
        }),
        Color,
        Image,
        //Highlight,
        TextAlign.configure({ types: ['heading', 'paragraph'] }),
        Placeholder.configure({ placeholder }),
      ],
      editorProps:{
        attributes:{
          style: font ? `font-family: ${font}, sans-serif;` :''
        }
      },
      autofocus:true,
      content: initialContent,
      onCreate({ editor }) {
      // Delay setting font until editor is ready and hasn't already set font
          if (defaultFont && !hasSetFont.current) {
            editor.chain().setFontFamily(defaultFont).run()
            hasSetFont.current = true
          }
      },
      onUpdate: ({ editor }) => onChange(editor.getHTML()),
    });
  
    // cleanup on unmount
   useEffect(() => {
    if (editor && editor.isEditable && initialContent && editor.getHTML() !== initialContent) {
      editor.commands.setContent(initialContent);
    }
  }, [editor, initialContent]);
  

    return editor
  } 
  
 
  export const TiptapEditorContent = ({ editor }) => {
    const {sectionid, subsection, selectedelement} = queryParamsStore.state
    const [showFloatingLinkInput, setShowFloatingLinkInput] = useState(false);
    const [floatingLinkUrl, setFloatingLinkUrl] = useState('');
    const floatingLinkButtonRef = useRef(null);
    const snap = useSnapshot(sectionStore)
    const sections = snap?.sections || [];
    const section = sections.find((sec) => sec?.id === sectionid);
    const activeSection = subsection && section?.section_subsections
    ? section.section_subsections.find((sec) => sec?.id === subsection)
    : section;
    const elementss = activeSection?.section_elements;
    const activeElement = elementss?.find((el)=> el.id === selectedelement)
    const [font, setFont] = useState('Arial')

    useDidUpdate(()=> {
      if(activeElement){
        setFont(activeElement.styles.fontFamily)
      }
    },[activeElement])

    if (!editor) return null;
    const applyFloatingLink = () => {
        if (floatingLinkUrl) editor.chain().focus().setLink({ href: floatingLinkUrl }).run();
        setShowFloatingLinkInput(false);
        setFloatingLinkUrl(''); 
    };

    const changeFont = (font)=> {
      editor.chain().focus().setFontFamily(font).run()
    }
      
    
    return (
        <div className="border  h-full bg-white-light p-2">
        {editor &&   (
            <FloatingMenu editor={editor} className="bg-white border shadow rounded p-2 flex gap-2" shouldShow={({ state }) => !state.selection.empty}>
                <Toggle onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive('bold') ? 'active' : ''}><IconBold /></Toggle>
                <Toggle onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive('italic') ? 'active' : ''}><IconItalic /></Toggle>
                <Toggle
                  onClick={() => editor.chain().focus().toggleBulletList().run()}
                  className={editor.isActive('bulletList') ? 'active' : ''}
                >
                  <IconList />
                </Toggle>

                {/*<Fontdrop font={font} setFont={setFont} handleChange={changeFont}>
                        <Toggle onClick={(e) => e.stopPropagation()}>
                          <Label>{font}</Label>
                          <IconChevronCompactDown />
                        </Toggle>
                </Fontdrop>*/}
                
                <div className="relative"> 
                    <Toggle
                        ref={floatingLinkButtonRef}
                        onClick={() => setShowFloatingLinkInput(prev => !prev)}
                        className={editor.isActive('link') ? 'active' : ''}
                    >
                        <IconLink />
                    </Toggle>
                    {showFloatingLinkInput && (
                    <div className="absolute top-full mt-1 bg-white border shadow rounded p-2 flex gap-1" style={{ minWidth: '200px' }}>
                        <input
                          type="text"
                          className="flex-grow border p-1"
                          placeholder="Enter URL"
                          value={floatingLinkUrl}
                          onChange={e => setFloatingLinkUrl(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && applyFloatingLink()}
                          autoFocus
                        />
                        <button onClick={applyFloatingLink} className="btn">OK</button>
                    </div>
                    )}
                </div>
            </FloatingMenu>
        )}
          { <EditorContent editor={editor} className="prose max-w-none p-2" />}
        </div>
      );
  };

  export function Fontdrop({children, font, setFont, handleChange}){
    const queryClient = useQueryClient()
    const [search, setSearch] = useState('');
    const {data:fonts} = useQuery({
        queryKey:['GLOBAL_FONTS'], 
        queryFn:async()=> {
          const {data} = await axios.get(`/api/v2/global/fonts`)
          return data;
        },
        initialData:()=>{return queryClient.getQueryData(['GLOBAL_FONTS']);}
    });

    const filteredFonts = fonts?.filter((font) =>
        font.font_name.toLowerCase().includes(search.toLowerCase())
    );
    
    return(
      <>
     {fonts && <DropdownMenu >
      
      <DropdownMenuTrigger onClick={(e) => e.stopPropagation()} asChild>
        {children}
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="start" className="bg-white w-full h-[30vh] overflow-scroll">
        <div className="sticky top-0 right-0 left-0 bg-white p-2">
          <Input type="text" value={search} placeholder="search" size="sm" onChange={(e)=> setSearch(e.target.value)} />
        </div>
        <DropdownMenuGroup>
          {filteredFonts?.map((font, index)=> (
              <DropdownMenuItem key={index} asChild>
                <button 
                  //data-style="ghost" 
                  onClick={(e)=> {
                    e.stopPropagation(); 
                    setFont(font.font_name)
                    handleChange(font.font_name)
                            
                  }} 
                  className="flex flex-col items-start p-2"
                >
                  <span className='text-sm font-text' style={{fontFamily:font.font_name}}> {font.font_name}</span>
                  <p className='text-xs font-text text-muted-foreground' style={{fontFamily:font.font_name}}>This is a text</p>
                </button> 
              </DropdownMenuItem>
            ))}   
          </DropdownMenuGroup>
        </DropdownMenuContent>
    </DropdownMenu>} 
      </>
    )
  }