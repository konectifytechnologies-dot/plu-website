 import { queryParamsStore } from "@/stores/queryParamsStore";
 import { useMediaQuery } from "@mantine/hooks";
 import TextElement from "./text-element";
 import HoverBtn from "@/components/ui/hoverbtn";
 import { ensureRgba } from "@/lib/utilFns";
 import { useSnapshot } from "valtio";


 const DynamicVideoBanner = ({section})=> {

     const variantComponents = {
            BannerOne,
            BannerTwo:BannerThree,
            BannerThree
     };
     if(section.section_variant === null){
         return <BannerThree section={section} />
     }
     const RenderComponent = variantComponents[section.section_variant];
     
     return <RenderComponent section={section} />
 }

 export function BannerOne({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const singleMedia = media[0];
    const {styles, mobileStyles} = section;
    const isMobile = mediaquery === 'mobile';
    const width = parseInt(section.styles.width ?? '45')
    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);

    const gradient = `linear-gradient(
        90deg,
        ${colorWithAlpha} 0%,
        ${colorWithAlpha} 100%,
        ${colorWithAlpha.replace(/[\d.]+\)$/,'0)')} 100%,
        rgba(0,0,0,0) 100%
    )`;
    const height = mediaquery === 'mobile' || !isDesktop
                        ? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh')
                        : (styles?.height ? `${styles.height}vh` : '65vh')
                        

    const sectionStyle = {
        maxWidth: isMobile ? mobileStyles.width + 'rem' ?? '100rem' : styles.width + 'rem' ?? '100rem',
        height,
        display: 'flex',
        justifyContent: 'center',
        background: styles.bg_color,
        marginBlock: isMobile  || !isDesktop? mobileStyles.marginBlock + 'rem' ?? '0rem' : styles.marginBlock + 'rem' ?? '0rem',
        //marginInline: isMobile || !isDesktop ? mobileStyles.marginInline + 'rem' ?? '0rem' : styles.marginInline+ 'rem' ?? '0rem'
        
    };
    
    return(
        <>
        <section aria-label="Split hero" style={sectionStyle} >
                <div 
                style={{
                    width:'100%',  
                    height, 
                    display:'flex', 
                    flexDirection: isMobile || !isDesktop ? mobileStyles.flexDirection ?? 'column' : styles.flexDirection ?? 'row',
                    alignItems: isMobile || !isDesktop ? mobileStyles.alignItems ?? 'center' : styles.alignItems ?? 'center',
                    }}
                >
                    <div 
                        style={{
                            width:isMobile || !isDesktop ? '100%' : `${width}%`, 
                            minHeight:isMobile || !isDesktop ? 'fit-content' : height, 
                            background:styles.bg_color, 
                            display:'flex', 
                            flexDirection:'column', 
                            justifyContent:'center', 
                            position:'relative',
                            paddingBlock: isMobile || !isDesktop ? mobileStyles.paddingBlock + 'px' ?? '0rem' : styles.paddingBlock + 'px' ?? '0rem',
                            paddingInline: isMobile ? mobileStyles.paddingInline + 'px' ?? '0rem' : styles.paddingInline + 'px' ?? '0rem',
                        }}
                    >
                        <div>
                            {textelements.map((item)=> (
                                <TextElement key={item.id} element={item} />
                            ))}
                            <div className="flex flex-row gap-4 py-4">
                                {buttons.map((btn, index)=>(
                                    <div key={index}><HoverBtn {...btn}  /></div>
                                ))} 
                            </div> 
                        </div>
                    </div>
                    <div
                        style={{
                            position: "relative",
                            width: `${100 - width}%`,
                            height,
                            borderRadius:
                            isMobile || !isDesktop
                                ? (mobileStyles.borderRadius ?? 0) + "px"
                                : (styles.borderRadius ?? 0) + "px",
                            overflow: "hidden", // ensures video doesn't spill outside border radius
                        }}
                    >
                        <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            background: gradient ?? "rgba(0,0,0,0.3)", // optional
                            zIndex: 0,
                        }}
                        />
                        {styles.videourl && (
                            <video 
                                src={styles.videourl}
                                autoPlay
                                muted
                                loop
                                preload="auto"
                                playsInline 
                                 style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover", // ensures video covers background like CSS background-size: cover
                                    zIndex: 1,
                                }}
                            />
                        )}

                    </div>

                    
                </div>

            </section>

        </>
    )
 }

 function BannerTwo({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const singleMedia = media[0];
    const {styles, mobileStyles} = section;
    const isMobile = mediaquery === 'mobile';
    const maxWidth = isMobile || !isDesktop ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '1') + 'px' : (styles.paddingBlock ?? '1') + 'px';
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '1') + 'px' : (styles.paddingInline ?? '1') + 'px';
    const height = mediaquery === 'mobile' || !isDesktop
                        ? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh')
                        : (styles?.height ? `${styles.height}vh` : '65vh')

    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'column') : (styles.flexDirection ?? 'column'),
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem'
    }
    return(
        <>
            <section style={{background:styles.bg_color}}>
                <div style={{marginInline:'auto', maxWidth, paddingBlock, paddingInline}}>
                    <div style={sectionStyles}>
                        <div>
                            {textelements.map((element, index) => (<TextElement key={index} element={element} />))}
                            <div>
                                {buttons.map((element, index)=> (<HoverBtn key={index} {...element} />))}
                            </div>
                        </div>
                        <div>
                            {styles.type === 'video' && styles.videourl && (
                                <video 
                                    src={styles.videourl}
                                    autoPlay
                                    muted
                                    loop
                                    preload="auto"
                                    playsInline 
                                    style={{
                                        height: 'auto',
                                        maxHeight:'45vh',
                                        minHeight:'45vh',
                                        width:'100%',
                                        objectFit: "cover", // ensures video covers background like CSS background-size: cover
                                        zIndex: 0,
                                    }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
 }

const BannerThree = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const {styles, mobileStyles} = section;
    const {bg_color, type, opacity, height, paddingBlock, paddingInline, imgurl} = styles
    const isMobile = mediaquery === 'mobile';
    const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width + 'rem' ?? '100%') : (section.styles.width + 'rem' ?? '100%');
    const colorWithAlpha = ensureRgba(bg_color, opacity);
    const gradient = `linear-gradient(
    90deg,
    ${colorWithAlpha} 0%,
    ${colorWithAlpha} 100%,
    ${colorWithAlpha.replace(/[\d.]+\)$/,'0)')} 100%,
    rgba(0,0,0,0) 100%
  )`;

    
    const bannerHeight = mediaquery === 'mobile' || !isDesktop
                        ? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh')
                        : (styles?.height ? `${styles.height}vh` : '65vh');
    const alignItems = mediaquery === 'mobile' || !isDesktop
                        ? (mobileStyles?.alignItems ? `${mobileStyles.alignItems}` : 'left')
                        : (styles?.alignItems ? `${styles.alignItems}` : 'left');
    const sectionStyle = {
        position: 'relative',
        width: '100%',
        overflow:'hidden',
        minHeight:bannerHeight,
        paddingInline: isMobile || !isDesktop ? section.mobileStyles.paddingInline + 'px' ?? '0px' : section.styles.paddingInline + 'px' ?? '0px'
  }

    return(
        <>
           <section style={sectionStyle}> 
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    src={styles.videourl} // your S3 video link
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        zIndex: 0,
                    }}
                />
                <div
                    style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: gradient ?? "rgba(0,0,0,0.3)", // optional
                    zIndex: 0,
                    }}
                ></div>
               <div 
                    style={{
                        position:'relative',
                        display:'flex', 
                        flexDirection:'column', 
                        //maxWidth:!isMobile ? '40%' : "", 
                        marginInline:'auto', 
                        justifyContent:isMobile || !isDesktop ? (mobileStyles.justifyContent ?? 'center') : (styles.justifyContent ?? 'center'), 
                        paddingBlock: isMobile || !isDesktop ? section.mobileStyles.paddingBlock + 'px' ?? '0px' : section.styles.paddingBlock + 'px' ?? '0px',
                        //alignItems, 
                        height:bannerHeight,
                        maxWidth,
                        marginInline:'auto',
                        height:bannerHeight,
                        zIndex:2,
                        
                    }}
                >
                   {textelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))}
                    <div className="flex flex-row gap-4">
                        {buttons.map((btn)=>(
                            <HoverBtn key={btn.id} {...btn} />
                        ))} 
                    </div> 

                </div>
            </section>
        </>
    )
}

 export default DynamicVideoBanner