import HoverBtn from "@/components/ui/hoverbtn";
import TextElement from "../../Components/text-element";
import { cn } from "@/lib/utils";
import { queryParamsStore } from "@/stores/queryParamsStore";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import { ensureRgba } from "@/lib/utilFns";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";

const DynamicCTA = ({section})=> {

    const variants = {
        CTAOne,
        CTATwo,
        CTAThree,
        CTAFour,
        HopsmithCTA,
    }
    if(section.section_variant === null){
        return <CTAOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];
    if(RenderComponent === undefined || RenderComponent === null){
         return <CTAOne section={section} />
    }
    
    return <RenderComponent section={section}/>
}

const CTAOne = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile'
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const {styles, mobileStyles} = section
    const height = isMobile || !isDesktop ? (mobileStyles.height ?? '40')+ 'vh' : (styles.height ?? '45') + 'vh'
    const alignItems = isMobile || !isDesktop ? (mobileStyles.alignItems ?? 'center') : (styles.alignItems ?? 'center');
    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
    const width = isMobile || !isDesktop ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem'
    const gradient = `linear-gradient(
    90deg,
    ${colorWithAlpha} 0%,
    ${colorWithAlpha} 100%,
    ${colorWithAlpha.replace(/[\d.]+\)$/,'0)')} 100%,
    rgba(0,0,0,0) 100%
  )`;

  const sectionStyle = {
        position: 'relative',
        minHeight:height,
        backgroundColor:styles.bg_color,
        backgroundImage: styles.type === 'image' ? `${gradient}, url("${styles.imgurl}")` : gradient,
        backgroundSize: isMobile  || !isDesktop? mobileStyles.backgroundSize ?? 'cover' : styles.backgroundSize ?? 'cover',
        backgroundPosition: isMobile || !isDesktop ? mobileStyles.position || 'center' : styles.position || 'center',
        backgroundRepeat: 'no-repeat',
        //maxWidth : isMobile || !isDesktop ? (mobileStyles.width ?? '100') + '%' : (styles.width ?? '100') + '%',
        borderRadius: isMobile || !isDesktop ? (mobileStyles.borderRadius ?? '0') + 'px' : (styles.borderRadius ?? '0') + 'px',
        marginInline: isMobile || !isDesktop ? (mobileStyles.marginInline ?? '0') + 'px' : (styles.marginInline ?? '0') + 'px' ,
        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
  }

 
    return( 
        <> 

            <section style={sectionStyle}> 
                <div 
                    style={{
                        display:'flex', 
                        flexDirection:'column', 
                        marginInline:'auto', 
                        justifyContent:'center', 
                        height,
                        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px',
                        maxWidth: width,
                        marginInline:'auto'
                    }} 
                >
                    {textelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))}
                    <div>
                        {buttons.map((btn)=>(
                            <HoverBtn key={btn.id} {...btn} />
                        ))}  
                    </div> 
                </div>
            </section> 
        </>
    )
}

export const CTATwo = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const isMobile = mediaquery === 'mobile';
    const {mobileStyles, styles} = section;
    const paddingBlock = isMobile ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px';
    const paddingInline = isMobile ? mobileStyles.paddingInline + 'px' || '2px' : styles.paddingInline + 'px' || '4px';
    const padding = `${paddingBlock} ${paddingInline}`
    const height = isMobile ? mobileStyles.height + 'vh' || '45vh' : styles.height + 'vh' || '65vh'

    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
    const gradient = `linear-gradient(
    90deg,
    ${colorWithAlpha} 0%,
    ${colorWithAlpha} 100%,
    ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
    rgba(0,0,0,0) 100%
  )`;

    const sectionStyle = {
        position: 'relative',
        width: '100%',
        minHeight: height,
        maxWidth : isMobile || !isDesktop ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem',
        backgroundColor: styles.bg_color,
        marginInline:'auto',
        backgroundImage: styles.type === 'image' ? `${gradient}, url("${styles.imgurl}")` : gradient,
        backgroundSize: 'cover',
        backgroundPosition: isMobile || !isDesktop ? mobileStyles.position || 'center' : styles.position || 'center',
        backgroundRepeat: 'no-repeat',
        
        borderRadius: isMobile || !isDesktop ? (mobileStyles.borderRadius ?? '0') + 'px' : (styles.borderRadius ?? '0') + 'px'
    }
   
    return(
        <>
           <section style={sectionStyle}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: isMobile ? mobileStyles.alignItems ?? 'start' : styles.alignItems??  'start',
                        justifyContent:isMobile ? mobileStyles.justifyContent ?? 'normal' : styles.justifyContent??  'normal',
                        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
                        //alignItems: isMobile ? mobileStyles.alignItems ?? 'left' : styles.alignItems ?? 'center', 
                        height
                    }}
                >
                    <div>
                        {textelements.map((element) => (
                            <TextElement key={element.id} element={element} />
                        ))}
                        <div>
                            {buttons.map((btn) => (
                                <HoverBtn key={btn.id} {...btn} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export const CTAThree = ({ section }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const singleMedia = media[0];
    const { styles, mobileStyles } = section;
    const isMobile = mediaquery === 'mobile';
    const width = parseInt(section.styles.width ?? '45')
    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
    const gradient = `linear-gradient(
    90deg,
    ${colorWithAlpha} 0%,
    ${colorWithAlpha} 100%,
    ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
    rgba(0,0,0,0) 100%
  )`;
    const height = mediaquery === 'mobile' || !isDesktop
        ? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh')
        : (styles?.height ? `${styles.height}vh` : '65vh')
    const justifyContent = isMobile ? mobileStyles.justifyContent  ?? 'normal' : styles.justifyContent ?? 'normal'
    const alignItems = isMobile ? mobileStyles.alignItems  ?? 'start' : styles.alignItems ?? 'start'
    const paddingBlock = isMobile ? mobileStyles.paddingBlock + 'px'  ?? '10px' : styles.paddingBlock + 'px' ?? '10px'
    const paddingInline = isMobile ? mobileStyles.paddingInline + 'px'  ?? '10px' : styles.paddingInline + 'px' ?? '10px'
    const maxWidth = isMobile ? mobileStyles.maxWidth + 'rem'  ?? '70rem' : styles.maxWidth + 'rem' ?? '70rem'
    const objectFit = isMobile ? mobileStyles.objectFit   ?? 'cover' : styles.objectFit  ?? 'cover'
    const sectionStyle = {
        width: '100%',
        minHeight:height,
        display: 'flex',
        flexDirection: isMobile ? mobileStyles.flexDirection   ?? 'colum' : styles.flexDirection  ?? 'row',
        //marginBlock: isMobile || !isDesktop ? mobileStyles.marginBlock + 'rem' ?? '0rem' : styles.marginBlock + 'rem' ?? '0rem',
        //marginInline: isMobile || !isDesktop ? mobileStyles.marginInline + 'rem' ?? '0rem' : styles.marginInline+ 'rem' ?? '0rem'

    };




    return ( 
        <>
            <section style={sectionStyle}>
                <div style={{display:'flex', flex:'1',   alignItems,  background:styles.bg_color }}>
                    <div style={{width: '100%', paddingInline, paddingBlock }}>
                        <div>
                            {textelements.map((item) => (
                                <TextElement key={item.id} element={item} />
                            ))}
                            <div className="flex items-center gap-2">
                                {buttons.map((btn, index) => (
                                    <div key={index} className="flex-1 w-full"><HoverBtn {...btn} /></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div style={{flex:'1'}}>
                    <img
                        src={section.styles.imgurl}
                        alt=""
                        style={{
                            width:'100%',
                            height,
                            objectFit
                        }}
                        //style={styles.image}
                    />
                </div>
            </section>

        </>
    )
}

export const CTAFour = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const { bg_color, imgurl, opacity, alignItems, height, position, type } = section.styles;
    const isMobile = mediaquery === 'mobile'
    const width = isMobile || !isDesktop ? parseInt(section.mobileStyles.width ?? '10') : parseInt(section.styles.width ?? '100')
    const slideHeight = isMobile ? section.mobileStyles.height + 'vh' || '45vh' : section.styles.height + 'vh' || '65vh'
    const colorWithAlpha = ensureRgba(bg_color, opacity);
    const cappedWidth = Math.min(width, 70);
    const maxWidth =  isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem';
    const borderRadius= isMobile ? section.mobileStyles.borderRadius + 'px' ?? '0px' : section.styles.borderRadius + 'px' ?? '0px';
    const gradient = `linear-gradient(
  90deg,
  ${colorWithAlpha} 0%,
  ${colorWithAlpha.replace(/[\d.]+\)$/, `${opacity})`)} ${cappedWidth.toString() + '%'},
  ${colorWithAlpha.replace(/[\d.]+\)$/, "0)")} 100%
)`;

    const sectionStyle = {
        position: 'relative',
        minHeight: slideHeight,
        backgroundColor: bg_color,
        backgroundImage: type === 'image' ? `url("${imgurl}")` : gradient,
        backgroundSize: 'cover',
        backgroundPosition: isMobile ? section.mobileStyles.position || 'center' : section.styles.position || 'center',
        backgroundRepeat: 'no-repeat',
        maxWidth,
        marginInline: 'auto',//isMobile ? section.mobileStyles.marginInline + 'px' ?? '0px' : section.styles.marginInline + 'px' ?? '0px',
        marginBlock: isMobile ? section.mobileStyles.marginBlock + 'px' ?? '0px' : section.styles.marginBlock + 'px' ?? '0px',
        borderRadius: isMobile ? section.mobileStyles.borderRadius + 'px' ?? '0px' : section.styles.borderRadius + 'px' ?? '0px',
    };

    const btnStyles = {
        display:'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: 'center',
        justifyContent:'center',
        gap:'1rem'
    }
    return(
        <>
            <section style={sectionStyle}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1, background: gradient, borderRadius }} />
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 2, borderRadius }}>
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            //alignItems: isMobile ? slide.mobileStyles.alignItems ?? 'start' : slide.styles.alignItems ?? 'start',
                            height: slideHeight,
                            borderRadius,
                            paddingInline: isMobile ? section.mobileStyles.paddingInline + 'px' ?? '0px' : section.styles.paddingInline + 'px' ?? '0px',
                        }}
                    >
                        <div>
                            {textelements.map((item) => (
                                <TextElement key={item.id} mainsection={section.section_id} element={item} />
                            ))}
                            <div>
                                {buttons.map((btn, index) => (
                                    <div key={index}><HoverBtn {...btn} mainsection={section.section_id} /></div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

const HopsmithCTA = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const paragraphs = section.section_elements.filter(element => element.type === 'text' && element.data.style === 'p');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const {bg_color, opacity, type, imgurl, alignItems, gridCols, paddingBlock} = section.styles
    const isMobile = mediaquery === 'mobile'
   
    return(
        <>
        <section style={{background:bg_color, paddingBlock:paddingBlock + 'px'}}>
            <div className={cn("grid grid-cols-2", isMobile && 'grid-cols-1')}>
                <div>
                    {media.length >= 1 && (<MediaComponent element={media[0]} className="w-full"/>)}
                </div>
                <div className="flex items-center flex-col mx-auto justify-center">
                    {media.length > 1 && (
                       <div className="flex items-center justify-center mx-auto"> <MediaComponent element={media[1]} className="w-[250px]"/></div>
                    )}
                    <div className="flex flex-col justify-center items-center h-[40vh] px-4">
                        {textelements.map((item)=> (
                            <TextElement key={item.id} element={item} />
                        ))}
                        {buttons.map((btn)=> (
                            <HoverBtn key={btn.id} {...btn}/>
                        ))}
                    </div>
                    {media.length > 2 && (
                        <MediaComponent element={media[2]} className="w-full"/>
                    )}
                </div>
            </div>
        </section>

        </>
    )
}

export default DynamicCTA