import { Link } from "react-router";
import SearchBar from "./SearchBar";
import ToggleMenu from "./Togglemenu";
import { Mail, Phone } from "lucide-react";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import SelectNavbar from "./SelectNavbar";
import ClickSubsection from "../../Components/ClickSubsection";
import SelectLogoElement from "../Logos/SelectLogoElement";
import LogoElement from "@/Features/Sections/Components/LogoElement";
import TextElement from "../../Components/text-element"; 
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useMediaQuery } from "@mantine/hooks";
import HoverBtn from "@/components/ui/hoverbtn";
import { useSnapshot } from "valtio";
 
const DynamicNavbarVariants = ({navbar})=> {  

    const variants = { 
        NavbarOne,
        NavbarTwo,
        NavbarThree,
        NavbarFour:NavbarOne, 
        NavbarFive:NavbarFour, 
        NavbarSix:NavbarOne,
        NavbarSeven:NavbarOne, 
        HopsmithNavbar:NavbarOne
    }

    if(navbar && navbar.section_variant === null){
        return <NavbarOne section={navbar} />
    }

    const RenderComponent = variants[navbar.section_variant];
    if(RenderComponent === undefined || RenderComponent === null){
        return <NavbarOne section={navbar} />
    }
    
    return (<>{RenderComponent && <RenderComponent section={navbar}  />}</>)
}


const NavbarOne = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const menu = section.section_elements.find(element => element.data.icon === 'IconMenu');
    const buttons = section.section_elements.filter(element => element.data.icon !== 'IconMenu' && element.type === 'button' );
    const logos = section.section_elements.filter(element => element.type === 'logoList')[0];
    const media = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section;
    const list = section.section_elements.filter(element => element.type === 'list')[0];
    const hasSubsections = section.section_subsections.length >= 1
    const maxWidth=isMobile || !isDesktop  ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const border = section.styles.border ?? false
    const borderWidth = section.styles.borderWidth ?? '1' + 'px';
    const borderColor  =  (section.styles.borderColor ?? '#121212')
    console.log(media);
    const navstyles = {
        background:styles.bg_color,
        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
        maxWidth, 
        marginInline:'auto',
        
    }
 
    let topbar, texts, background, padding, pictures;
    

    if (hasSubsections) {
        topbar = section.section_subsections[0];

        const { bg_color, paddingBlock } = topbar.styles || {};
        background = bg_color;
        padding = paddingBlock;

        texts = topbar.section_elements?.filter(el => el.type === 'list'  || el.type === 'text'); 
        pictures = topbar.section_elements?.filter(el => el.type === 'media') || [];
    } 
    return( 
        <>
            {<header
                style={{
                    [border] : `${borderWidth}  solid`,
                    borderColor
                }}
            >
                {hasSubsections && 
                    <ClickSubsection  id={section.id} subsectionid={topbar.id}>
                        <div style={{background:topbar.styles.bg_color, paddingBlock: padding + 'px', }} >
                                <div style={{width:'fit-content'}}>
                                    {texts.length >=1 && (
                                        <>
                                            {texts.map((el)=> (
                                                <TextElement key={el.id} element={el} mainsection={section.id} />
                                            ))}
                                        </>
                                    )}
                                </div>
                        </div>
                    </ClickSubsection>
                } 
                <nav style={navstyles}>
                    <div  className="flex items-center justify-between">
                        <span>
                            <span className="sr-only">Logo</span>
                            <LogoElement element={media[0]} />
                        </span>
                        {isMobile ? <HoverBtn {...menu} /> : <ToggleMenu element={list} buttons={buttons}></ToggleMenu>}
                    </div>               
                </nav>
            </header>} 
        </>
    )
}



export const NavbarTwo = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const menu = section.section_elements.find(element => element.data.icon === 'IconMenu');
    const buttons = section.section_elements.filter(element => element.data.icon !== 'IconMenu' && element.type === 'button' );
    const logos = section.section_elements.filter(element => element.type === 'logoList')[0];
    const media = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section;
    const list = section.section_elements.filter(element => element.type === 'list')[0];
    const hasSubsections = section.section_subsections.length >= 1
    const maxWidth=isMobile || !isDesktop  ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const border = section.styles.border ?? false
    const borderWidth = section.styles.borderWidth ?? '1' + 'px';
    const borderColor  =  (section.styles.borderColor ?? '#121212')
    
    const navstyles = {
        background:styles.bg_color,
        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
        [border]: `${borderWidth} solid`,
        borderColor ,
    }

    let topbar, texts, background, padding, pictures;
    

    if (hasSubsections) {
        topbar = section.section_subsections[0];

        const { bg_color, paddingBlock } = topbar.styles || {};
        background = bg_color;
        padding = paddingBlock;

        texts = topbar.section_elements?.filter(el => el.type === 'list'  || el.type === 'text'); 
        pictures = topbar.section_elements?.filter(el => el.type === 'media') || [];
    } 
 

    return(
        <>
            <header>
                {hasSubsections && 
                    <ClickSubsection  id={section.id} subsectionid={topbar.id}>
                        <div style={{background:topbar.styles.bg_color, paddingBlock: padding + 'px', }} >
                                <div style={{width:'fit-content'}}>
                                    {texts.length >=1 && (
                                        <>
                                            {texts.map((el)=> (
                                                <TextElement key={el.id} element={el} mainsection={section.id} />
                                            ))}
                                        </>
                                    )}
                                </div>
                        </div>
                    </ClickSubsection>
                }
                 <div style={navstyles}>
                        <nav>
                            <div style={{maxWidth, marginInline:'auto'}} className="flex items-center justify-between">
                                <span>
                                    <span className="sr-only">Logo</span>
                                    <LogoElement element={media[0]} />
                                </span>
                                {isMobile ? <HoverBtn {...menu} /> : <ToggleMenu element={list} buttons={null} ></ToggleMenu>}
                                <div className="flex items-center gap-2">
                                    {buttons && buttons.length >= 1 && (
                                        <>
                                            {buttons.map((btn) => (
                                                <HoverBtn key={btn.id} {...btn} />
                                            ))}
                                        </>
                                    )}
                                </div>
                            </div>               
                        </nav>
                 </div>
            </header>
        </>
    )
}

export const NavbarThree = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.data.icon !== 'IconMenu' && element.type === 'button' );
    const menu = section.section_elements.find(element => element.data.icon === 'IconMenu');
    const logos = section.section_elements.filter(element => element.type === 'logoList')[0];
    const media = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section;
    const list = section.section_elements.filter(element => element.type === 'list')[0];
    const hasSubsections = section.section_subsections.length >= 1
    
    
    let topbar, texts, background, padding, pictures;
    

    if (hasSubsections) {
        topbar = section.section_subsections[0];

        const { bg_color, paddingBlock } = topbar.styles || {};
        background = bg_color;
        padding = paddingBlock;

        texts = topbar.section_elements?.filter(el => el.type === 'list'  || el.type === 'text'); 
        pictures = topbar.section_elements?.filter(el => el.type === 'media') || [];
    }  
    return(
        <>
            {<div>
                <div  className="max-w-screen-xl mx-auto px-4 py-2">
                    <div className="flex items-center justify-between py-2 md:flex-col md:w-full md:items-start">
                        <div className="md:flex md:w-full items-center gap-2 md:gap-6">
                            <div>
                                <Link href="/">
                                   <LogoElement element={media[0]} />
                                </Link>
                            </div>
                            {<div className="hidden md:flex md:gap-4 md:w-full">
                                {<SearchBar/>}
                                
                            </div>}
                            
                        </div> 
                        <div className="flex items-center gap-4 md:hidden">
                            {isMobile ? <HoverBtn {...menu} /> : <ToggleMenu element={list} buttons={buttons}></ToggleMenu>}
                        </div> 
                    </div>
                    {<div className="md:hidden">{<SearchBar/>}</div>}
                </div> 
                {!isMobile && <div style={{backgroundColor: styles.bg_color}} className="hidden md:block">
                    <div className="max-w-screen-xl flex justify-between mx-auto py-2 px-4 text-center text-white md:text-left md:flex gap-2 items-center">
                        {<ToggleMenu element={list} buttons={buttons}></ToggleMenu>}
                    </div>
                </div>}
            </div>}
        </>
    )
}

const NavbarFour = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const menu = section.section_elements.find(element => element.data.icon === 'IconMenu');
    const buttons = section.section_elements.filter(element => element.data.icon !== 'IconMenu' && element.type === 'button' );
    const logos = section.section_elements.filter(element => element.type === 'logoList')[0];
    const media = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section;
    const list = section.section_elements.filter(element => element.type === 'list')[0];
    const hasSubsections = section.section_subsections.length >= 1
    const param = isMobile ? 'mobileStyles' : 'styles'
    const maxWidth=isMobile || !isDesktop  ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const border = section.styles.border ?? false
    const borderWidth = section.styles.borderWidth ?? '1' + 'px';
    const borderColor  =  (section.styles.borderColor ?? '#121212')
    const borderRadius = isMobile   ? (section.mobileStyles.borderRadius ?? '0') + 'px' : (section.styles.borderRadius ?? '0') + 'px'

    const navstyles = {
        background:styles.bg_color,
        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
        borderRadius
    }
  
    return( 
        <>
            {<header style={{maxWidth,  marginInline:'auto'}} > 
                <nav style={navstyles}>
                    <div  className="flex items-center justify-between">
                        <span>
                            <span className="sr-only">Logo</span>
                            <LogoElement element={media[0]} />
                        </span>
                         {isMobile ? <HoverBtn {...menu} /> : <ToggleMenu element={list} buttons={buttons} ></ToggleMenu>}
                    </div>               
                </nav>
            </header>} 
        </>
    )
}

export const NavbarFive = ({colors, name, logo, font, conctact_info, navbar_pages})=> {
    const emails =  conctact_info.emails;
    const numbers = conctact_info.numbers; 
   
    const topBarBgcolor= colors.topBarBg_color
    const topBartxtColor = colors.topBarTxt_color
    const mainColor = colors.MidBarBg_color
    const maintextColor = colors.MidBartxt_Color 
    const hoverColor = colors.HoverColor
    const bottomBgcolor = colors.BottomBarBg_color
    const bottomTxtColor = colors.BottomBartxt_color
    return(
        <>
            <header>
                {<div style={{background:topBarBgcolor}}>
                    <div className="flex flex-col md:flex-row items-center gap-2 container mx-auto md:max-w-7xl py-2">
                        <div className='flex  items-center gap-1'>
                            <Phone strokeWidth={1} size={20} color={topBartxtColor} />
                            <ul className="md:flex items-center gap-2">
                                {numbers.map((number, i)=>(
                                    <li style={{color:topBartxtColor, fontFamily:`${font}`}} key={i} className='font-medium text-xs md:text-sm'>{number}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail  strokeWidth={1} size={20} color={topBartxtColor}/>
                            <ul className="md:flex items-center gap-2">
                                {emails.map((email, i)=>(
                                    <li style={{color:topBartxtColor, fontFamily:`${font}`}} secondaryColor key={i} className='font-medium text-xs md:text-sm'>{email}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>}
                <nav style={{background:mainColor}}>
                    <div className="flex items-center justify-between container mx-auto md:max-w-7xl">
                        <Link href="/">
                            <span className="sr-only">{name + 'Logo'}</span>
                            {<Image src={logo} width={200} height={200} className="w-[150px]" />}
                        </Link>
                        {<ToggleMenu pages={navbar_pages}  textColor={maintextColor} bgcolor={mainColor} hoverColor={hoverColor}></ToggleMenu>}
                    </div>              
                </nav> 


            </header>
        </>
    )
}

export const NavbarSix = ({section}) => {

    return(
        <>
          

        </>
    )
}
const NavbarSeven = ({section})=> {
    return(
        <>

        </>
    )
}
const HopsmithNavbar = ({section})=> {
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const list = section.section_elements.filter(element => element.type === 'list')[0];
    //const logos = section.section_elements.filter(element => element.type === 'logoList')[0];
    const media = section.section_elements.filter(element => element.type === 'media');
    const {type, imgurl, bg_color, paddingBlock, opacity} = section.styles;
    const hasSubsections = section.section_subsections.length >= 1
    let topbar, background, padding, logos, pictures;
    

    if (hasSubsections) { 
        topbar = section.section_subsections[0];

        const { bg_color, paddingBlock } = topbar.styles || {};
        background = bg_color;
        padding = paddingBlock;

        logos = topbar.section_elements?.find(el => el.type === 'logoList');
        pictures = topbar.section_elements?.filter(el => el.type === 'media') || [];
    }

    return( 
        <>
            <SelectNavbar section={section}>
                {hasSubsections && (
                    <ClickSubsection id={section.id} subsectionid={topbar.id}>
                        <div style={{background}}>
                            <div className="flex justify-center items-center">
                                <div>
                                    <div className="hidden md:block">
                                        {pictures.length >=1 && <span>
                                            <MediaComponent element={pictures[0]} mainsection={section.id}  className="w-[250px]"  />
                                        </span>}
                                    </div>
                                </div>
                               <div>
                                 {logos && (
                                    <SelectLogoElement element={logos} mainsection={section.id}>
                                        <ul className="grid grid-cols-3  items-center">
                                            {logos.data.list.map((logo, index)=> (
                                                <li key={index}>
                                                    <span className="grid place-items-center "><img src={logo.logo} className="w-24" /></span>
                                                </li>
                                            ))}
                                        </ul>
                                    </SelectLogoElement>
                                 )}
                               </div> 
                            </div>
                        </div>
                    </ClickSubsection>
                )}
                <div style={{background:bg_color, paddingBlock: paddingBlock + 'px'}}>
                    <nav aria-label="Global" className="flex items-center justify-between md:justify-center max-w-6xl py-4 container mx-auto">
                        {/*media.length >= 1 && (
                            <MediaComponent element={media[0]} className="w-[150px]" />
                        )*/}  
                        {<ToggleMenu element={list} buttons={buttons}></ToggleMenu>}
                    </nav>
                </div>
            </SelectNavbar>

        </>
    )
}

export default DynamicNavbarVariants



