import { Menu, X } from 'lucide-react';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import { cn } from '@/lib/utils';
import DropdownNavbarLink from './DropdownNavbarLink';
import NavbarLink from './NavbarLink';
import { useQuery } from '@tanstack/react-query';
import { queryParamsStore } from '@/stores/queryParamsStore';
import { useUpdateQueryParams } from '@/hooks/useUpdateQueryParams';
import HoverBtn from '@/components/ui/hoverbtn';
import { useSnapshot } from 'valtio';
import axios from '@/lib/axios';

export default function ToggleMenu({element, buttons}){
    const params = useSnapshot(queryParamsStore)
    const {siteid, mediaquery, selectedelement, page} = params?.state;
    const [opened, {toggle}] = useDisclosure(false);
    const matches = useMediaQuery('(min-width: 56.25em)');
    const isOpen = opened && !matches;
    const isMobile = mediaquery === 'mobile';
    const updateQueryParams = useUpdateQueryParams();
    const {background, color, fontFamily, gap, hovercolor, paddingBlock, fontSize} = element.styles;
    
    const {data:pages, isPending, isLoading, isError, error} = useQuery({
        queryKey:['WEBSITE_PAGES', {type:'main_page', belongs_to:'general', id:siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/pages/${siteid}?type=main_page&for=general`)
            return data;
        }
    });
    const isActive = element.id === selectedelement
    const flexGap = gap.toString(); 

    
    const handleClick = ()=> {  
            updateQueryParams({
                editortab: 'element',
                selectedelement: element.id, 
                sectionid: element.section_id,
                subsection:  null
            });
    }

    return(
        <>
            <div className="flex lg:hidden">
                <button
                    type="button"
                    onClick={toggle}
                    className="flex flex-col gap-1"
                >
                    <span style={{background:color}} className="sr-only">Open main menu</span>
                    <span style={{background:color}}  className='h-px w-6'></span>
                    <span  style={{background:color}} className='h-px w-6'></span>
                    <span style={{background:color}}  className='h-px w-6'></span>
                </button>
            </div>
            <div 
                 
                >

                <div className={`${!matches && opened ? 'fixed  top-0 bottom-0 right-0 left-0 p-4 flex flex-col z-50' : 'hidden md:flex md:items-center md:gap-x-8'}`}>
                    {!matches && opened && 
                        <div className='lg:hidden flex items-center justify-between'>
                            <h6  className='font-text font-bold text-base uppercase pb-8'>Menu</h6>
                            <button
                                type="button"
                                onClick={toggle}
                                style={{background:color}}
                                className="pb-8"
                            >
                                <span className="sr-only">Open main menu</span>
                                <X aria-hidden="true" strokeWidth={1} size={42}  />
                            </button>
                        </div>
                    }
                    <div 
                        className={cn("bg-transparent hover:ring-1 hover:ring-blue-500 hover:p-2 cursor-grab transition-all ease-in-out delay-150", isActive && 'ring-1 ring-blue-500 p-2')}
                        onClick={(e)=> {
                            e.stopPropagation();
                            handleClick()
                        }}
                    >
                        {pages && <ul style={{display:'flex', flexDirection:'row', gap:flexGap + 'px', alignItems:'center', justifyContent:'center'}}>
                            {pages.map((page)=> (
                                <li key={page.id}>{page.has_dropdown ? <DropdownNavbarLink {...page} styles={element.styles}/> : <NavbarLink {...page} styles={element.styles} /> }</li>
                            ))}
                        </ul>} 
                    </div>
                    {buttons && buttons.length >= 1 && (
                        <div>
                            {buttons.map((btn, index)=> (<HoverBtn key={index} {...btn} />))}
                        </div>
                    )} 
                </div>
            </div>
        </>
    )
} 