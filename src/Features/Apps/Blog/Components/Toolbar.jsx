import { useState, useRef, useEffect } from 'react';
import { Toggle } from '@/components/ui/toggle';
import { IconBold, IconItalic, IconStrikethrough, IconH1, IconList, IconListNumbers, IconLink, IconQuote, IconH2, IconLetterPSmall, IconH3, IconH4, IconH5, IconH6, IconAlignLeft, IconAlignRight, IconAlignCenter, IconAlignJustified, IconUnderline, IconPhoto, IconPalette, } from '@tabler/icons-react';
import { IconChevronCompactDown } from '@tabler/icons-react';
import ChangeImage from '@/Features/Sections/Editor/Components/ChangeImage';
import { useDisclosure } from '@mantine/hooks';
import { readLocalStorageValue } from '@mantine/hooks';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuGroup, DropdownMenuTrigger } from '@/components/tiptap-ui-primitive/dropdown-menu';
import { queryParamsStore } from '@/stores/queryParamsStore';
import { useQueryClient, useQuery } from '@tanstack/react-query';
import { Fontdrop } from '../Hooks/useTiptapEditor';
import { readSessionStorageValue } from '@mantine/hooks';
import TextColorPicker from './TextColorPicker';
import useQueryParams from '@/hooks/useSearchParams';





const TiptapToolbar = ({ editor }) => {
  const { siteid } = queryParamsStore.state
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const linkButtonRef = useRef(null);
  const [open, handlers] = useDisclosure(false)
  const [openColors, colorHandlers] = useDisclosure(false)
  const value = readSessionStorageValue({ key: `editor-font-${siteid}` })
  const [font, setFont] = useState(value ? value : 'Arial')


  if (!editor) return null;


  const handleImageInsert = (img) => {
    const pic = img.file_path ? img.file_path : file
    console.log(pic);
    editor.chain().focus().setImage({ src: pic }).run();
  };

  const handleColorChange = (color) => {
    console.log(color)
    editor.chain().focus().setColor(color).run()
  }

  const applyLink = () => {
    if (linkUrl) {
      editor.chain().focus().setLink({ href: linkUrl }).run();
    }
    setShowLinkInput(false);
    setLinkUrl('');
  };

  const changeFont = (font) => {
    console.log(font)
    editor.chain().focus().setFontFamily(font).run()
  }

  return (
    <div className="flex  flex-wrap p-1 gap-2">
      <Toggle
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={editor.isActive('bold') ? 'active' : ''}
        aria-label="Toggle Bold"
      //size="lg"
      >
        <IconBold size={28} />
      </Toggle>
      <Toggle
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={editor.isActive('italic') ? 'active' : ''}
      //size="lg"
      >
        <IconItalic />
      </Toggle>
      <Toggle
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={editor.isActive('strike') ? 'active' : ''}
      //size="lg"
      >
        <IconStrikethrough />
      </Toggle>
      <Toggle
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={editor.isActive('underline') ? 'active' : ''}
      //size="lg"
      >
        <IconUnderline />
      </Toggle>
      <TypographyDropdown editor={editor} />
      <Toggle
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={editor.isActive('bulletList') ? 'active' : ''}
      //size="lg"
      >
        <IconList />
      </Toggle>
      <Toggle
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={editor.isActive('orderedList') ? 'active' : ''}
      //size="lg"
      >
        <IconListNumbers />
      </Toggle>
      <Toggle
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={editor.isActive('blockquote') ? 'active' : ''}
      //size="lg"
      >
        <IconQuote />
      </Toggle>
      <Toggle
        ref={linkButtonRef}

        onClick={() => setShowLinkInput(prev => !prev)}
        className={editor.isActive('link') ? 'active' : ''}
      //size="lg"
      >
        <IconLink />
      </Toggle>
      {showLinkInput && (
        <div className="relative">
          <div className="absolute mt-1 bg-white border shadow rounded p-2 flex gap-1" style={{ minWidth: '200px' }}>
            <input
              type="text"
              className="flex-grow border p-1"
              placeholder="Enter URL"
              value={linkUrl}
              onChange={e => setLinkUrl(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && applyLink()}
              autoFocus
            />
            <button onClick={applyLink} className="btn">OK</button>
          </div>
        </div>
      )}

      {/* Image upload button */}
      {<ChangeImage handleSelect={handleImageInsert} >
        <Toggle><IconPhoto /></Toggle>
      </ChangeImage >}

      {/* Color picker */}

      <TextColorPicker editor={editor} />
      {/*<input
        type="color"
        onChange={e => editor.chain().focus().setColor(e.target.value).run()}
        title="Text Color"
      />*/}
      {<Fontdrop font={font} setFont={setFont} handleChange={changeFont}>
        <Toggle>
          <label>{font}</label>
          <IconChevronCompactDown />
        </Toggle>
      </Fontdrop>}

      <Toggle
        onClick={() => editor.chain().focus().setTextAlign('left').run()}
        className={editor.isActive({ textAlign: 'left' }) ? 'active' : ''}
      //size="lg"
      >
        <IconAlignLeft />
      </Toggle>
      <Toggle
        onClick={() => editor.chain().focus().setTextAlign('center').run()}
        className={editor.isActive({ textAlign: 'center' }) ? 'active' : ''}
      //size="lg"
      >
        <IconAlignCenter />
      </Toggle>
      <Toggle
        onClick={() => editor.chain().focus().setTextAlign('right').run()}
        className={editor.isActive({ textAlign: 'right' }) ? 'active' : ''}
      //size="lg"
      >
        <IconAlignRight className="text-base" />
      </Toggle>
    </div>
  );
};

export const TypographyDropdown = ({ editor }) => {
  const { params } = useQueryParams()
  const queryClient = useQueryClient()
  const value = readLocalStorageValue({ key: `fonts-${params?.siteid}` });
  const defaultFont = value?.titlefont || ''
  const textFont = value?.textFont || '';
  const [selected, setSelected] = useState('Paragraph')
  const triggerRef = useRef(null);
  const [triggerWidth, setTriggerWidth] = useState(0);

  const { data: website, isPending, isLoading, isError, error } = useQuery({
    queryKey: ['SINGLE_WEBSITE', { id: params?.siteid }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/v2/single/website/${params?.siteid}`)
      return data;
    },
    initialData: () => {
      return queryClient.getQueryData(['SINGLE_WEBSITE', { id: params?.siteid }]);
    }
  });


  const options = [
    {
      title: 'Heading 1',
      level: 1,
      icon: IconH1,

    },
    {
      title: 'Heading 2',
      level: 2,
      icon: IconH2,

    },
    {
      title: 'Heading 3',
      level: 3,
      icon: IconH3,

    },
    {
      title: 'Heading 4',
      level: 4,
      icon: IconH4,

    },
    {
      title: 'Heading 5',
      level: 5,
      icon: IconH5,

    },
    {
      title: 'Heading 6',
      level: 6,
      icon: IconH6,

    },
    {
      title: 'Paragraph',
      level: 'p',
      icon: IconLetterPSmall,

    }

  ]

  const handleSelect = (item) => {
    console.log(item);
    setSelected(item.title)
    if (item.level === 'p') {
      editor.chain().focus().setParagraph().run()
      website && editor.chain().focus().setFontFamily(website?.shop_fonts.text).run()
    } else {
      editor.chain().focus().toggleHeading({ level: item.level }).run()
      website && editor.chain().focus().setFontFamily(website?.shop_fonts.headers).run()
    }
  }

  useEffect(() => {
    if (triggerRef.current) {
      setTriggerWidth(triggerRef.current.offsetWidth);
    }
  }, []);
  return (
    <>
      {<DropdownMenu>
        <DropdownMenuTrigger onClick={(e) => e.stopPropagation()} asChild>
          <Toggle
          >
            <span>{selected}</span>
            <IconChevronCompactDown stroke={1.2} />
          </Toggle>
          {/*<Toggle  ref={triggerRef} onClick={(e) => e.stopPropagation()}>
                  <IconChevronCompactDown stroke={1.2} />
                  <IconChevronCompactDown stroke={1.2} />
            </Toggle>*/}
        </DropdownMenuTrigger>
        <DropdownMenuContent side="bottom" align="start" className="bg-white w-full h-[30vh] overflow-scroll">
          <DropdownMenuGroup>
            {options?.map((option, index) => (
              <DropdownMenuItem key={index} asChild>
                <button
                  //data-style="ghost" 
                  onClick={(e) => {
                    e.stopPropagation();
                    //editor.chain().focus().toggleHeading({ level: option.level}).run()
                    handleSelect(option)

                  }}
                  className="flex items-center gap-2"
                >
                  <option.icon stroke={1.2} />
                  <span className='text-xs font-text'> {option.title}</span>
                </button>
              </DropdownMenuItem>
            ))}

          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>}

    </>
  )
}



export default TiptapToolbar;
