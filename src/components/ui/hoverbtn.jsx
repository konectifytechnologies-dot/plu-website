import { cn } from "@/lib/utils";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { useMediaQuery } from '@mantine/hooks';
import ElementAction from '@/Features/Sections/Editor/Components/ElementAction';
import { useSnapshot } from 'valtio';
import iconMap from '@/lib/socialicons';

export default function HoverBtn({id, section_id, type, data,styles, mobileStyles, mainsection=null}){
    const params = useSnapshot(queryParamsStore)
    const { mediaquery,  selectedelement,} = params.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const { 
        link, 
        icon, 
        variant, 
        text, 
        redirect_to, 
        aria_label 
    } = data || {};
    const updateQueryParams = useUpdateQueryParams();
    const isActive = id && id === selectedelement;
    const element = {id,section_id, data,styles, type, mobileStyles}
    const IconComponent = icon && icon !== '' ? iconMap[icon] : null;
    if(!id || id === undefined){
        return null
    }
    const handleClick = ()=> { 
        updateQueryParams({
          editortab: 'button',
          selectedelement: id, 
          sectionid:mainsection ? mainsection : section_id,
          subsection: mainsection ? section_id : null,
          listItem:null,
          sidebartab:null
        });
    }
    
    const elementStyles = {
        display:'flex',
        flexDirection:isMobile || !isDesktop ? mobileStyles.flexDirection ?? 'left' : styles.flexDirection ?? 'center',
        justifyContent:isMobile || !isDesktop ? mobileStyles.justifyContent ?? 'left' : styles.justifyContent ?? 'center',
        alignItems:'center',
        gap: isMobile || !isDesktop ? mobileStyles.gap + 'px' ?? '14px' : styles.gap + 'px' ?? '14px',
        background:styles.background || styles.bg_color,
        color:styles.color || '#000000',
        fontFamily:styles.fontFamily,
        fontSize: isMobile || !isDesktop ? mobileStyles.fontSize + 'px' || '14px' : styles.fontSize + 'px' || '16px',
        paddingBlock : isMobile || !isDesktop ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px',
        paddingInline : isMobile || !isDesktop ? mobileStyles.paddingInline + 'px' || '2px' : styles.paddingInline + 'px' || '4px',
        borderRadius : isMobile || !isDesktop ? mobileStyles.borderRadius + 'px' || '2px' : styles.borderRadius + 'px' || '4px',
        width: isMobile || !isDesktop ? (mobileStyles.width ?? '100') + '%' : (styles.width ?? '100') + '%',
        marginBlock : isMobile || !isDesktop ? (mobileStyles.marginBlock ?? '0' ) + 'rem' : (styles.marginBlock ?? '0' ) + 'rem',
        marginInline:isMobile || !isDesktop ? mobileStyles.marginInline ?? 'initial' : styles.marginInline ?? 'initial', 
    }
    

    return(
        <>

         <div>
            {isActive && <ElementAction element={element} />}
            <div
                style={elementStyles}
                className={cn('hover:ring-1 hover:ring-blue-500 hover:p-2', isActive && 'ring-1 ring-blue-500 p-2')}
                onClick={(e)=> {
                e.stopPropagation();
                handleClick()
                }} 
            >
    

                <span>{text}</span>
                {IconComponent && <IconComponent color={elementStyles.color} />}
            </div>
         </div>
        </>
    )
}