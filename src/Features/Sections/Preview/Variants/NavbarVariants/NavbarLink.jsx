import { useMediaQuery } from '@mantine/hooks';
import { cn } from '@/lib/utils';



export default function NavbarLink({id, name, page_font, main_page_id, page, reference_id, has_content, has_dropdown, slug, title, belongs_to, styles}){
    const matches = useMediaQuery('(min-width: 56.25em)');
    const isButton = title === 'Donate';
    const url = `/page?pageid=${id}&pagename=${slug}&mainpage=${page}&mainpageid=${main_page_id}&has_content=${has_content}&reference=${reference_id}&dropdown=${has_dropdown}`
    const {background, color, fontFamily, gap, hovercolor, paddingBlock, fontSize} = styles;
    return(
        <>
            
            <span
                href={url}
                style={{color:color, fontFamily, fontSize:fontSize + 'px'}}
                className={cn('font-medium text-sm')}
            >
                {name}
            </span>

        </>
    )
}