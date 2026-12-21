import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import iconMap from "@/lib/socialicons";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { queryParamsStore } from "@/stores/queryParamsStore";
import ElementAction from "../../Editor/Components/ElementAction";
import { useMediaQuery } from "@mantine/hooks";
import { IconStarFilled } from "@tabler/icons-react";
import { useSnapshot } from "valtio";
import he from 'he'
import LinklistLink from "./linklistLink";

const TextElement = ({element, mainsection=null, className=''}) => {
    const params = useSnapshot(queryParamsStore)
    const {selectedelement, mediaquery} = params?.state
    const updateQueryParams = useUpdateQueryParams();
    const isActive = element && element?.id === selectedelement
    const isEditable = true;

    if(!element || element === undefined){
      return null
    }
    const width = mediaquery === 'mobile' ? (element.mobileStyles.width ?? '100') + '%' :  (element.styles.width ?? '100') + '%'
    const handleClick = ()=> { 
        updateQueryParams({
          editortab: 'element',
          selectedelement: element.id, 
          sectionid:mainsection ? mainsection : element.section_id,
          subsection: mainsection ? element.section_id : null,
          listItem:null,
        });
    } 

    const variants = { 
      text:Text,
      socialmediaicons: SocialmediaIcons,
      list:ListElement,
      content:Content,
      price:Text,
      rating:Rating,
      iconList:IconList,
      linkList

    }

    if(element.type === null){
        return (
        <>
        {isActive && (<ElementAction element={element} />)}
          <div className="py-2">
            {isActive && <span className="bg-blue-500 px-1 py-1 font-text text-sm">{element.type}</span>}
              <div 
              style={{marginInline:'auto'}}
                //className={cn("bg-transparent hover:ring-1 hover:ring-blue-500 hover:p-2 cursor-grab transition-all ease-in-out delay-150", isActive && 'ring-1 ring-blue-500 p-2 my-3')} 
                onClick={(e)=> {
                  e.stopPropagation(); 
                  handleClick()
                }} 
              >
                <Text element={element} className={className} />
            </div>
          </div>
        </>
        )
    }
    const RenderComponent = variants[element.type];
        
    return (
        <>
          {isActive && (<ElementAction element={element} />)}
          {isActive && <span className="bg-blue-500 px-1 py-1 font-text text-sm text-white">{element.type}</span>}
          <div 
            
            className={cn(
              '',
              isEditable && "bg-transparent hover:ring-1 hover:ring-blue-500 hover:p-2 cursor-grab transition-all ease-in-out delay-150", 
              isActive && ' ring-1 ring-blue-500 p-2'
            )} 
            onClick={(e)=> {
              e.stopPropagation();
              handleClick() 
            }} 
          >
            <RenderComponent element={element} className={className} />
          </div> 
        </>
    )
}

const textVariants = cva("tracking-light", {
    variants: {
      type: {
        title: "tracking-tighter text-left font-regular",
        subtitle: "font-medium",
        paragraph: "text-justify leading-relaxed tracking-tight p-0 m-0",
      },
    },
    defaultVariants: { 
      type: "paragraph",
    },
  });

const SocialmediaIcons = ({element})=> {
  const params = useSnapshot(queryParamsStore)
  const {selectedelement, mediaquery} = params?.state
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const {id, section_id, data, styles,type} = element;
  const {text,list, style:Comp} = data;
  const isMobile = mediaquery === 'mobile'
  const {fontFamily, fontSize, background, paddingBlock, textAlign, color, display, flexDirection, gap} = styles;

  const listStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile ? (element.mobileStyles.gridTemplateColumns ?? '1') : (element.styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile ? (element.mobileStyles.gap ?? '1') + 'rem' : (element.styles.gap ?? '1') + 'rem',
        backgroundColor:background,
        color,
        alignItems:textAlign,
        fontSize,
        paddingBlock: paddingBlock + 'px' ?? '1px'
  }
  
  const iconStyles = {
      borderRadius: isMobile ? (element.mobileStyles.borderRadius ?? '0') + 'px' : (element.styles.borderRadius ?? '0') + 'px',
      border: element.styles.border ?? false,
      borderWidth : element.styles.borderWidth ?? '1' + 'px',
      borderColor  : (element.styles.borderColor ?? '#121212')
  }

  return(
    <>
      <ul style={listStyles}> 
          {list.map((item,index)=> {
            const isImage = item.icon && item.icon.includes('https://disqav.s3.eu-west-1.amazonaws.com/disqav/')
            const IconComponent = iconMap[item.icon];
            return(
                <li key={index} style={iconStyles} className="grid place-items-center w-14 h-14">
                    {item.icon && (<>{isImage ? <img src={item.icon} alt={item.title + 'icon'} className="w-6"/> : 
                    <IconComponent stroke={1.2} color={color} size={parseInt(fontSize)} /> }</>)}
                </li>
            )
          })}
      </ul>
    </>
  )
}

const linkList = ({element})=> {
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const params = useSnapshot(queryParamsStore)
  const {sectionid, mediaquery, subsection, selectedelement} = params?.state
  const {styles, mobileStyles, data} = element;
  const isMobile = mediaquery === 'mobile'

  const gridStyles = {
    display:'grid',
    gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
    gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'px' : (styles.gap ?? '1') + 'px',
    paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '1') + 'px' : (styles.paddingBlock ?? '1') + 'px',
    paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '1') + 'px' : (styles.paddingInline ?? '1') + 'px',
  }

  const linkStyle = {
    color:styles.color,
    fontFamily:styles.fontFamily,
    fontSize: isMobile ? (mobileStyles.fontSize ?? '14') + 'px' : (styles.fontSize ?? '14') + 'px',
  }

  return(
    <>
    <ul style={gridStyles}>
      {data.list.map((link)=> (
        <LinklistLink 
          key={link.id} 
          link={link} 
          element={element}
          sectionid={element.section_id} 
          elementid={element.id} 
          styles={linkStyle} 
        />
      ))}
    </ul>
    </>
  )
}

const IconList = ({element})=> {
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const params = useSnapshot(queryParamsStore)
  const {sectionid, mediaquery, subsection, selectedelement} = params?.state
  const isMobile = mediaquery === 'mobile'
  const {id, section_id, data, styles,type} = element;
  const {text,list, style:Comp} = data;
  const {fontFamily, fontSize, background, paddingBlock, textAlign, color, display, flexDirection, gap} = styles;
  const border = element.styles.border ?? false
  const borderWidth = element.styles.borderWidth ?? '1' + 'px';
  const borderColor  =  (element.styles.borderColor ?? '#121212')
  const listStyles = {
        //backgroundColor:background,
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (element.mobileStyles.gridTemplateColumns ?? '1') : (element.styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap:gap + 'px' ?? '0px',
        color,
        alignItems:textAlign,
        fontSize,
        paddingBlock: paddingBlock + 'px' ?? '1px',
        [border] : `${borderWidth}  solid`,
        borderColor,
        paddingBlock: isMobile || !isDesktop ? (element.mobileStyles.paddingBlock ?? '0') + 'px' :  (element.styles.paddingBlock ?? '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (element.mobileStyles.paddingInline ?? '0') + 'px' :  (element.styles.paddingInline ?? '0') + 'px',
        marginBlock: isMobile || !isDesktop ? (element.mobileStyles.marginBlock ?? '0') + 'rem' :  (element.styles.marginBlock ?? '0') + 'rem'

  }

  

  return(
    <>
      <ul style={listStyles}>
          {list.map((item,index)=> {
            const isImage = item.icon && item.icon.includes('https://assets.disqav.com/disqav/')
            const IconComponent = iconMap[item.icon];
            return(
                <li key={index} className="flex items-center gap-2">
                    {item.icon && 
                    <span style={iconStyles}>
                      {item.icon && (<>{isImage ? <img src={item.icon} alt={item.title + 'icon'} className="w-6"/> : 
                      <IconComponent stroke={1.2} color="#fff" size={parseInt(fontSize)} /> }</>)}
                    </span>}
                    <p
                      style={{
                        fontFamily:styles.fontFamily,
                        fontSize,
                        color:styles.color
                      }}
                      className="flex items-center gap-1"
                    >
                      <span>{item.value}</span>
                      <span>{item.title}</span>
                    </p>
                </li>
            )
          })}
      </ul>
    </>
  )
}

export const ListElement = ({element, className})=> {
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const {id, section_id, data, styles,type} = element;
    const params = useSnapshot(queryParamsStore)
    const {sectionid, mediaquery, subsection, selectedelement} = params?.state
    const {text,list, style:Comp} = data;
    const isMobile = mediaquery === 'mobile'
    const {fontFamily, fontSize, background, paddingBlock, textAlign, color, display, flexDirection, gap} = styles;

    const listStyles = {
        //backgroundColor:background,
        display,
        flexDirection,
        gap:gap + 'rem' ?? '0px',
        color,
        alignItems:textAlign,
        fontSize,
        paddingBlock: isMobile  || !isDesktop ? (element.mobileStyles.paddingBlock ?? '1') + 'px' : (element.styles.paddingBlock ?? '1') + 'px',
        paddingInline : isMobile || !isDesktop  ? (element.mobileStyles.paddingInline ?? '1') + 'px' : (element.styles.paddingInline ?? '1') + 'px',
        textTransform:  (styles.textTransform ?? 'none'),
        fontStyle:  (styles.fontStyle ?? 'normal'),
        fontWeight:  (styles.fontWeight ?? 'normal')
    }

    const iconStyles = {
      borderRadius: isMobile ? (element.mobileStyles.borderRadius ?? '0') + 'px' : (element.styles.borderRadius ?? '0') + 'px',
      border: element.styles.border ?? false,
      borderWidth : element.styles.borderWidth ?? '1' + 'px',
      borderColor  : (element.styles.borderColor ?? '#121212'),
      backgroundColor:background,
  }

  return(
    <>
        <div style={listStyles}>
          {list.map((item, index)=> {
              const isImage = item.icon && item.icon.includes('https://assets.disqav.com/disqav/')
              const IconComponent = iconMap[item.icon];
              const values = item.value.split(',')
              return(
                <li key={index} className="flex items-start gap-2">
                  {item.icon && (
                    <span style={iconStyles} className="w-14 h-14 grid place-items-center" >{isImage ? <img src={item.icon} alt={item.title} className="w-6"/> : 
                    <IconComponent stroke={1.2} color="#fff" size={parseInt(fontSize)} />
                    }
                    </span>)}
                    <div className="flex flex-col">
                      <span style={{color, fontFamily, fontSize:fontSize + 'px'}}>{item.title}</span>
                      <span style={{color, fontFamily, fontSize:fontSize + 'px'}} >
                        {values.map((value, index)=> <small key={index} className="block">{value}</small>)}
                      </span> 
                    </div>
                </li>
              )
          })}
        </div>
      </>
  )
}

const Rating = ({element}) => {
  const params = useSnapshot(queryParamsStore)
  const {sectionid, mediaquery, subsection, selectedelement} = params?.state
  const isMobile = mediaquery === 'mobile';
  const {id, section_id, data, styles, mobileStyles, type:element_type} = element;
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px';
  const fontSize = isMobile || !isDesktop ? parseInt(mobileStyles.fontSize ?? '12') : parseInt(styles.fontSize ?? '12')
  const textStyles = {
    paddingBlock,
    display:'flex',
    justifyContent: isMobile ? (mobileStyles.textAlign ?? 'normal') : (styles.textAlign ?? 'normal'),
    //alignItems:'center'
  }

  return(
    <ul  style={textStyles}>
      {Array(data.text)
        .fill(0)
        .map((_, index) => (
          <span key={index}><IconStarFilled color={styles.color} size={fontSize}   /></span>
      ))}
    </ul>
  )
}



const Text = ({element, className})=> {
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const {id, section_id, data, styles, mobileStyles, type:element_type} = element;
    if(element_type.includes('button') || element_type.includes('media')){return null}
    const {text,list, icon, style:Comp} = data;
    const params = useSnapshot(queryParamsStore)
  const {sectionid, mediaquery, subsection, selectedelement} = params?.state
    const isActive = id === selectedelement
    const isMobile = mediaquery === 'mobile';
    const border = styles.border ?? false 
    const borderSize = styles.borderSize ?? '1' + 'px';
    const borderColor  =  (styles.borderColor ?? '#121212')
    const IconComponent = icon && icon !== '' ? iconMap[icon] : null;

    const desktopStyles = {
      display:'flex', 
      flexDirection:isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'column') : (styles.flexDirection ?? 'row'),
      //gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (element.mobileStyles.gridTemplateColumns ?? '2') : (element.styles.gridTemplateColumns ?? '2')}, minmax(0, 1fr))`,
      //gap:isMobile || !isDesktop ?( mobileStyles.gap  ?? '0') + 'px' : (styles.gap ?? '0') + 'px',
      //alignItems:'center',
      justifyContent:isMobile  || !isDesktop? mobileStyles.textAlign ?? 'left' : styles.textAlign ?? 'left',
      gap:isMobile  || !isDesktop? mobileStyles ? mobileStyles.gap + 'px' : styles.gap + 'px' : styles.gap + 'px' || '16px',
      fontFamily:styles.fontFamily,
      color:styles.color,
      fontSize: isMobile  || !isDesktop? mobileStyles ? mobileStyles.fontSize + 'px' : styles.fontSize + 'px' : styles.fontSize + 'px' || '16px',
      background:styles.background,
      paddingBlock: isMobile || !isDesktop ? mobileStyles ? mobileStyles.paddingBlock + 'px' : styles.paddingBlock + 'px' : styles.paddingBlock + 'px' || '2px',
      paddingInline: isMobile || !isDesktop ? mobileStyles ? mobileStyles.paddingInline + 'px' : styles.paddingInline + 'px' : styles.paddingInline + 'px' || '2px',
      marginBlock : isMobile  || !isDesktop? (mobileStyles.marginBlock ?? '0' ) + 'px' : (styles.marginBlock ?? '0' ) + 'px',
      textAlign:isMobile  || !isDesktop? mobileStyles.textAlign ?? 'left' : styles.textAlign ?? 'left',
      letterSpacing:isMobile || !isDesktop ? mobileStyles ? mobileStyles.letterSpacing + 'px' : styles.letterSpacing : styles.letterSpacing + 'px' || 'normal',
      lineHeight:parseInt(isMobile || !isDesktop ? mobileStyles ? mobileStyles.lineHeight : styles.lineHeight : styles.lineHeight || '100') + '%',
      width: isMobile || !isDesktop ? (mobileStyles.width ?? '100') + '%' : (styles.width ?? '100') + '%',
      marginInline:isMobile || !isDesktop ? mobileStyles.marginInline ?? 'initial' : styles.marginInline ?? 'initial', 
      [border]: `${borderSize} solid`,
      borderColor: borderColor ?? '',
      textTransform:  (styles.textTransform ?? 'none'),
      fontStyle:  (styles.fontStyle ?? 'normal'),
      fontWeight:  (styles.fontWeight ?? 'normal'),
      borderRadius: isMobile || !isDesktop ?( mobileStyles.borderRadius || '0') + 'px' : (styles.borderRadius || '0') + 'px'
      //overflow:'hidden' 
    }  
    
    return(
        <>      
          <Comp className={cn( textVariants({ element_type }))} style={desktopStyles}>
              {IconComponent && <IconComponent color={desktopStyles.color} />}<span>{text}</span>
          </Comp>   
        </>
        
      
    )

}

const Content = ({element, className}) => {
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const params = useSnapshot(queryParamsStore)
  const {sectionid, mediaquery, subsection, selectedelement} = params?.state
  const {id, section_id, content, data, styles, mobileStyles, type:element_type} = element;
  const isMobile = mediaquery === 'mobile';

  const contentStyles = {
      fontFamily:styles.fontFamily,
      color:styles.color,
      fontSize: isMobile || !isDesktop ? mobileStyles ? mobileStyles.fontSize + 'px' : styles.fontSize + 'px' : styles.fontSize + 'px' || '16px',
      background:styles.background,
      paddingBlock: isMobile  || !isDesktop? mobileStyles ? mobileStyles.paddingBlock + 'px' : styles.paddingBlock + 'px' : styles.paddingBlock + 'px' || '2px',
      textAlign:styles.textAlign,
      letterSpacing:isMobile  || !isDesktop? mobileStyles ? mobileStyles.letterSpacing + 'px' : styles.letterSpacing : styles.letterSpacing + 'px' || 'normal',
      lineHeight:parseInt(isMobile || !isDesktop ? mobileStyles ? mobileStyles.lineHeight : styles.lineHeight : styles.lineHeight || '100') + '%',
      overflow:'hidden'
  }

  return(
    <div 
    style={contentStyles} 
    id="text"
    className="prose prose-lg dark:prose-invert max-w-none 
                prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-foreground
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-a:text-primary prose-a:underline hover:prose-a:text-primary/80
                prose-blockquote:border-l-primary prose-blockquote:bg-muted/40 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg
                prose-img:rounded-xl prose-img:border prose-img:border-border prose-img:shadow-sm prose-img:mx-auto prose-img:my-6"
    dangerouslySetInnerHTML={{ __html: content }}  
    />
  )
}

export default TextElement
