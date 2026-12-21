import { useDisclosure } from "@mantine/hooks"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { IconPencil, IconAlignLeft, IconCheck, IconX } from "@tabler/icons-react"
import { useState, useEffect } from "react"
import QuillTextEditor from "@/components/reusable/quilltexteditor"
import { useLiveQuery } from "dexie-react-hooks"
import { db } from "@/db/db"
import { updateElementData, updateElements } from "@/db/dbPost"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import he from 'he'
import { Pencil } from "lucide-react"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useSnapshot } from "valtio"
import { ListElement } from "../../Preview/Components/text-element"

export default function TextEditorPopup({ element }) {
  const [text, setText] = useState(element?.data?.text ?? '')
  const [content, setContent] = useState(element?.content ?? '')
  const [open, handlers] = useDisclosure(false)
  const params = useSnapshot(queryParamsStore);
  const { selectedelement, listItem } = params?.state || {};

  // Keep local state synced if element changes
  useEffect(() => {
    if(listItem){
      const link = element.data.list.find((item)=> item.id === listItem);
      setText(link.text);
    }else{
      setText(element?.data?.text ?? '')
      setContent(element?.content ?? '')
    }
  }, [element, listItem])

  const activeElement = useLiveQuery(
    async () => {
      if (!element?.id) return null
      const el = await db.elements.get(element.id)
      return el
    }, [element?.id]
  )

  function updateListItemText(text) {
    const currentList = element?.data?.list;
    if (!listItem || !Array.isArray(currentList)) return currentList || [];
  

    const newList = currentList.map((item) =>
      item.id === listItem
        ? {
            ...item,
            text:text,
          }
        : item
    );

    return newList
  }

  const isContentElement = activeElement?.type === 'content'

  const handleSave = async (value = null) => {
    const updateTextValue = value !== null ? value : text

    let data
    if (isContentElement) {
      const rawContent = content || ''
      const cleanedContent = rawContent.replace(/&nbsp;/g, ' ').trim()
      const decodedData = he.decode(cleanedContent)
      data = await updateElementData(activeElement?.id, { content: decodedData })
    } else {
      const newList = listItem ? updateListItemText(updateTextValue) : null;
      const updateData = listItem ? {list:newList} : {text:updateTextValue}
      data = await updateElements(activeElement?.id, 'data', updateData)
    }

    handlers.close()
    //console.log('Saved data:', data)
  }

  return (
    <Dialog open={open} onOpenChange={handlers.toggle}>
      <DialogTrigger asChild>
        <Button 
          size="sm"
          variant="outline"
          className="z-50 font-figtree gap-2 cursor-pointer bg-blue-600 text-white backdrop-blur-sm shadow-xs hover:text-white  hover:bg-blue-400 transition-all border-slate-200"
          onClick={(e) => e.stopPropagation()}
        >
          <Pencil className="w-4 h-4" />
          <span>Edit Text</span>
        </Button>
      </DialogTrigger> 

      <DialogContent className="sm:max-w-[720px]  px-4 gap-0">
        {/* Header with Visual Icon Badge */}
        <DialogHeader className="p-6 pb-4 bg-slate-50/50 border-b border-slate-100 flex flex-row items-start gap-4 space-y-0">
          <div className="p-2.5 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl shrink-0 mt-0.5">
            <IconAlignLeft className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <DialogTitle className="text-lg font-semibold text-slate-900 font-figtree leading-tight">
              {isContentElement ? 'Edit Rich Content' : 'Edit Plain Text'}
            </DialogTitle>
            <DialogDescription className="text-sm font-figtree text-slate-500">
              {isContentElement 
                ? 'Format your text layout, insert bullet points, and add links.' 
                : 'Modify the textual label or component header below.'}
            </DialogDescription>
          </div>
        </DialogHeader>

        {/* Content Body */}
        <div className="-mx-4  max-h-[50vh] overflow-y-auto px-4">
          <div className="rounded-xl border border-slate-200/80 bg-white shadow-xs focus-within:border-blue-500 transition-all">
            {isContentElement ? (
              <div>
                <QuillTextEditor 
                  value={content} 
                  onChange={(value) => setContent(value)} 
                  placeholder="Enter detailed description..." 
                />
              </div>
            ) : (
              <Textarea
                value={text}
                rows={4}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your text content here..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSave(e.target.value)
                  }
                }}
                className="w-full border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-4 text-slate-800 text-sm leading-relaxed resize-none bg-transparent"
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="p-4 px-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between sm:justify-between gap-3">
          <DialogClose asChild>
            <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-800 gap-1.5">
              <IconX className="w-4 h-4" />
              <span>Cancel</span>
            </Button>
          </DialogClose>

          <Button 
            type="button" 
            size="sm"
            onClick={(e) => {
              e.stopPropagation() 
              handleSave()
            }}
            className="font-figtree text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white gap-1.5 shadow-sm px-5 rounded-lg transition-all" 
          >
            <IconCheck className="w-4 h-4" />
            <span>Save Changes</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}