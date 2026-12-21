import { NavDropdown, Tabs, Tab, TriggerWrapper, Trigger  } from "@/components/ui/navdropdown";
import { useMediaQuery } from "@mantine/hooks"

export default function DropdownNavbarLink({name, page_font, slug, title, sub_pages, belongs_to, styles}){
    const matches = useMediaQuery('(min-width: 56.25em)');
    const page = {name, page_font, slug, title, sub_pages, belongs_to}
    const {background, color, fontFamily, gap, hovercolor, paddingBlock, fontSize} = styles;
    return(
        <>
            {matches && <NavDropdown>
                <TriggerWrapper>
                    <Trigger font={fontFamily} color={color}>
                        <span style={{fontFamily, fontSize:fontSize + 'px', color}}>{name}</span>
                    </Trigger>
                </TriggerWrapper> 
                <Tabs>
                    <Tab>
                        <ul className="w-full">
                            {sub_pages && sub_pages.map((page)=>(
                                <li key={page.id}>
                                    <span style={{fontFamily, fontSize:fontSize + 'px'}} href="#" className="block rounded-lg px-4  text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700">{page.title}</span>
                                </li>
                            ))}
                        </ul>
                    </Tab>
                </Tabs>
            </NavDropdown>}
            {!matches && <MobileDropdown styles={styles} {...page}/>}
        </>
    )
}

const MobileDropdown = ({name, page_font, slug, title, sub_pages, belongs_to, styles})=> {
    const {background, color, fontFamily, gap, hovercolor, paddingBlock, fontSize} = styles;
    return(
        <>
            <details className="group [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold">
                    <span style={{color, fontFamily}} className='text-sm font-medium'>{title}</span>
                    <span className="shrink-0 transition duration-300 group-open:-rotate-180">
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                            className="size-5"
                            viewBox="0 0 20 20"
                            fill={color}
                        >
                            <path
                                fillRule="evenodd"
                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </span>
                </summary>
                <ul className="mt-2 space-y-1 px-4">
                    {sub_pages && sub_pages.map((page)=>(
                        <li key={page.id}>
                            <a style={{color, fontFamily}} href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700">{page.title}</a>
                        </li>
                    ))}
                </ul>
           </details>
        </>
    )
}