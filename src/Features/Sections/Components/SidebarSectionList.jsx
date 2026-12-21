import { useState, useEffect, useMemo } from "react";
import { SidebarGroup,  SidebarGroupLabel} from "@/components/ui/sidebar";
import AddSection from "./AddSection";
import { queryParamsStore } from "@/stores/queryParamsStore"; 
import { IconArrowNarrowLeft, IconSearch, IconPercentage0, IconDeselect, IconGripVertical, IconPlus } from '@tabler/icons-react';
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { Button } from "@/components/ui/button";
import { CSS } from '@dnd-kit/utilities';
import { debounceSync } from "@/lib/debounceSync";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import EmptyState from "@/components/placeholders/EmptyList";
import { useSnapshot } from "valtio";
import { rearangeSections } from "@/db/dbPost";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useLiveQuery } from "dexie-react-hooks";
import { fetchSections } from "@/db/dbPost";




export default function SidebarSectionlist(){
    const params = useSnapshot(queryParamsStore)
    const {siteid, page, sectiontab, sectiontypequery, pagename} = params?.state;
    const [items, setItems] = useState([]);
    const updateQueryParams = useUpdateQueryParams();
    const hasSections = items?.length >= 1;

    const sections = useLiveQuery(
        () =>fetchSections({queryKey: ['PAGE_SECTIONS',{id:page, website: siteid}]}),[page, siteid]
    );
    const allSections = sections?.filter(sec => sec.name !== 'Footer' && sec.name !== 'Navbar');


    const [query, setQuery] = useState(sectiontypequery ? sectiontypequery: '')

    useEffect(()=> {
        if(query.length < 1){
            updateQueryParams({sectiontypequery:null})
        }
        updateQueryParams({sectiontypequery:query})
    },[query])
   
    useEffect(() => {
        if (allSections) {
         const items = allSections?.filter((s)=> s?.page_id && s.page_id !== null);
            setItems(items.map((i)=> i.id));
        }
    }, [allSections, sections]);



    const sensors = useSensors(useSensor(PointerSensor));
    const handleDragEnd = async (event) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;

        const oldIndex = items.indexOf(active.id);
        const newIndex = items.indexOf(over.id);
        const newItems = arrayMove(items, oldIndex, newIndex);
        setItems(newItems);


        const navbar = sections.find((sec) => sec.name === "Navbar");
        const footer = sections.find((sec) => sec.name === "Footer");
        const reorderedPageSections = newItems.map((id) =>
            allSections.find((sec) => sec.id === id)
        );
        const ids = reorderedPageSections.map((sec)=> sec.id)
        const data = await rearangeSections(ids)
        //page._dirty = true;
        const url = `/api/post/rearrange-sections?id=${page}`;
        debounceSync(`page-${page}`, async() => {
            await sendFormData({order:newItems}, url, 'POST')
            //page._dirty = false;
        });
    };
    const icons = [IconDeselect, IconPercentage0, IconPlus ]

    return(
    <>
    {sectiontab === 'add' ? 
        <div className="py-4">
            <Button variant="outline" type="button" className="w-full font-figtree" onClick={()=>updateQueryParams({sectiontab: 'list'})}><IconArrowNarrowLeft /> Back To Sections</Button>
            <Label className="font-bebas py-2 font-medium text-lg">Select a Section To Add</Label>
            <div className="*:not-first:mt-2 py-2">
                <div className="relative">
                    <Input
                        className="peer ps-9 font-figtree pe-9 bg-white border-primary"
                        placeholder="Search..."
                        type="search"
                        value={query}
                        onChange={(e)=>setQuery(e.target.value)}
                    />
                    <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                        <IconSearch stroke={1} />
                    </div>
                </div>
            </div>
        </div>
            :
        <div>
            <Button type="button" size="lg" className="w-full font-figtree" onClick={()=>updateQueryParams({sectiontab: 'add'})}><IconPlus stroke={1.2} />Add New Section</Button>
        </div>
    }
    {sectiontab === 'add' ?  
        <div>
            <AddSection />
        </div>
        :
        <div className="space-y-3 overflow-x-hidden"> 
            {allSections && 
                <>
                            <SidebarGroup>
                                <SidebarGroupLabel className="font-figtree">{pagename ? pagename + 'Sections' : 'Page Sections' }</SidebarGroupLabel>
                                {allSections && (
                                    <>
                                        {!hasSections ? 
                                        <div className="flex flex-col justify-center gap-4 h-64">
                                            <EmptyState icons={icons} title="No Sections found" description="This Page Has No sections"  />
                                            <Button type="button" className="w-full font-figtree" onClick= {()=> updateQueryParams({sectiontab:'add'})}>Add Section<IconPlus /></Button>
                                        </div>
                                        :
                                        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                                            <SortableContext items={items} strategy={verticalListSortingStrategy}>
                                                <ul>
                                                    {items.map((id) => {
                                                        const section = allSections.find((s) => s.id === id);
                                                        if (!section) return null;
                                                        return <SortableItem key={id} id={id} name={section.name} />;
                                                    })}
                                                </ul>
                                            </SortableContext>
                                        </DndContext> 
                                        }
                                    </>
                                )}
                            </SidebarGroup>
                </>
            }
        </div>
    }
    </>
    )
}

const SortableItem = ({ id, name }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      className="cursor-move border font-figtree p-3 text-sm rounded mb-2 bg-white shadow flex items-center gap-2"
    >
        <IconGripVertical stroke={1.2} />
      {name}
    </li>
  );
};