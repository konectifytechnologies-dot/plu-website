import { cn } from "@/lib/utils"
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { AnimatePresence, motion } from "framer-motion"
import { Play, XIcon } from "lucide-react"
import { useState } from "react"
import { useMediaQuery } from "@mantine/hooks"
import ListPicture from "./ListPicture"
import ElementAction from "../Editor/Components/ElementAction"
import { useSnapshot } from "valtio"


export default function MediaComponent({element,  mainsection=null, className}){
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const params = useSnapshot(queryParamsStore)
    const {selectedelement, mediaquery } = params?.state;
    const isMobile = mediaquery === 'mobile';
    const updateQueryParams = useUpdateQueryParams();
    const isEditable = true;
    const isActive = element && element?.id === selectedelement;

    if(!element || element === undefined){
      return null
    }

    const picHeight = isMobile|| !isDesktop
  ? (element.mobileStyles?.height ? element.mobileStyles.height + 'vh' : '45vh')
  : (element.styles?.height ? element.styles.height + 'vh' : '65vh');

const cornerRadius = isMobile|| !isDesktop
  ? (element.mobileStyles?.rounded ? element.mobileStyles.rounded + 'px' : '0px')
  : (element.styles?.rounded ? element.styles.rounded + 'px' : '0px');

const elementPosition = isMobile|| !isDesktop
  ? (element.mobileStyles?.position || 'center')
  : (element.styles?.position || 'center');




    const handleClick = ()=> {  
        updateQueryParams({
          editortab: 'media',
          selectedelement: element.id, 
          sectionid:mainsection ? mainsection : element.section_id,
          subsection: mainsection ? element.section_id : null,
          listItem:null,
          sidebartab:null
          //sidebartab:'uploads',
          //isOpen:true
        }); 
    }

    const variants = {
      picture:ImgElement,
      icon:Icon,
      logo:Logo,
      video:VideoElement,
      product:ProductImage,
      badge:Badge,
      pictureList:PictureList
    }

    if(element.data.filetype === null || element.data.filetype === undefined){
        return(
          <div 
                //style={elementStyles}
                className={cn("w-full hover:border hover:px-1 hover:border-primary cursor-grab transition-all ease-in-out delay-150", isActive && 'ring-1 ring-blue-500 p-2')} 
                onClick={(e)=> {
                  e.stopPropagation();
                  handleClick()
                }}  
            >
                <div>
                    {isActive && (<ElementAction element={element} />)} 
                </div> 
                <ImgElement element={element} className="w-full" />                        
            </div>
        )
    }

    const RenderComponent = variants[element.data.filetype]

    
    
    return( 
        <>
            
            <div 
                //style={elementStyles}
                className={cn(
                  '',
                  isEditable && "w-full hover:border hover:px-1 hover:border-primary cursor-grab transition-all ease-in-out delay-150", 
                  isActive && 'ring-1 ring-blue-500 p-2')} 
                onClick={(e)=> {
                  e.stopPropagation();
                  handleClick()
                }}  
            >
                 <div className={cn('', isEditable && "")}>
                     {isActive && (<ElementAction element={element} />)} 
                 </div> 
                <RenderComponent element={element} className={className} />                         
            </div>
        </>
    )
}

const ImgElement = ({element, className})=> {
  const params = useSnapshot(queryParamsStore)
  const {mediaquery} = params?.state
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const isMobile = mediaquery === 'mobile';
  const param = isMobile ? 'mobileStyles' : 'styles'
  const styleValues = {
      height: element[param].rounded ? 'px' : 'vh',
      width:element[param].rounded ? 'px' : '%'
  }
  const height = isMobile || !isDesktop
  ? (element.mobileStyles?.height ? element.mobileStyles.height + styleValues.height : `45${styleValues.height}`)
  : (element.styles?.height ? element.styles.height + styleValues.height : '65vh');

  const width = isMobile || !isDesktop
  ? (element.mobileStyles?.width ? element.mobileStyles.width + styleValues.width : '60%')
  : (element.styles?.width ? element.styles.width + styleValues.width : '65%');

const borderRadius = isMobile || !isDesktop
  ? (element.mobileStyles?.borderRadius ? element.mobileStyles.borderRadius + 'px' : '0px')
  : (element.styles?.borderRadius ? element.styles.borderRadius + 'px' : '0px');

const objectPosition = isMobile || !isDesktop
  ? (element.mobileStyles?.position || 'center')
  : (element.styles?.position || 'center'); 
const objectFit = isMobile ? (element.mobileStyles.objectFit ?? 'cover') : (element.styles.objectFit ?? 'cover')

  return(
      
          <img
            src={element.data.url || 'https://assets.disqav.com/disqav/placeholder.jpg'}
            alt={element.data.alt}
            style={{
              height,
              //maxHeight:height,
              //minHeight:height,
              width,
              borderRadius,
              objectFit,
              objectPosition,
              aspectRatio:1,
              marginInline:'auto',
              paddingBlock: isMobile || !isDesktop ? (element.mobileStyles.paddingBlock ?? '1') + 'px' : (element.styles.paddingBlock ?? '1') + 'px',
              paddingInline: isMobile || !isDesktop ? (element.mobileStyles.paddingInline ?? '1') + 'px' : (element.styles.paddingInline ?? '1') + 'px',
              
            }}
            className={className}
          />

      

  )
}

const Icon = ({element})=> {
  const params = useSnapshot(queryParamsStore)
  const {mediaquery} = params?.state
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const isMobile = mediaquery === 'mobile';
  const height = isMobile || !isDesktop
  ? (element.mobileStyles?.height ? element.mobileStyles.height + 'px' : '60px')
  : (element.styles?.height ? element.styles.height + 'px' : '65px');

  const width = isMobile || !isDesktop
  ? (element.mobileStyles?.width ? element.mobileStyles.width + 'px' : '60px')
  : (element.styles?.width ? element.styles.width + 'px' : '65px');

   const iconSize = isMobile || !isDesktop
  ? (element.mobileStyles?.size ? element.mobileStyles.size + 'px'  : '50px')
  : (element.styles?.size ? element.styles.size + 'px'  : '55px');


  const borderRadius = isMobile || !isDesktop
  ? (element.mobileStyles?.borderRadius ? element.mobileStyles.borderRadius + '%' : '0%')
  : (element.styles?.borderRadius ? element.styles.borderRadius + '%' : '0%');

  
  return( 
    <>
      <div style={{background:element.styles.background, height, width, display:'grid', placeItems:'center', borderRadius}}>
        <img src={element.data.url} style={{width:iconSize, height:iconSize}} />
      </div>
    </>
  )
}

const Logo = ({element})=> {
  const params = useSnapshot(queryParamsStore)
  const {mediaquery} = params?.state
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const isMobile = mediaquery === 'mobile';
  const height = isMobile || !isDesktop
  ? (element.mobileStyles?.height ? element.mobileStyles.height + 'px' : '60px')
  : (element.styles?.height ? element.styles.height + 'px' : '65px');

  const width = isMobile || !isDesktop
  ? (element.mobileStyles?.width ? element.mobileStyles.width + 'px' : '60px')
  : (element.styles?.width ? element.styles.width + 'px' : '65px');

   const size = isMobile || !isDesktop
  ? (element.mobileStyles?.size ? element.mobileStyles.size + 'px'  : '150px')
  : (element.styles?.size ? element.styles.size + 'px'  : '155px');

  const borderRadius = isMobile || !isDesktop
  ? (element.mobileStyles?.borderRadius ? element.mobileStyles.borderRadius + 'px' : '0px')
  : (element.styles?.borderRadius ? element.styles.borderRadius + 'px' : '0px');

  const marginInline = isMobile || !isDesktop ? (element.mobileStyles.marginInline ?? 'auto') : (element.styles.marginInline ?? 'auto');

  
  
  return( 
    <>
        
          <img src={element.data.url} style={{width}} />
        
    </> 
  )
}

const Badge = ({element})=> {
  const params = useSnapshot(queryParamsStore)
  const {mediaquery} = params?.state
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const isMobile = mediaquery === 'mobile';
  const {title} = element.data
  const height = isMobile || !isDesktop
  ? (element.mobileStyles?.height ? element.mobileStyles.height + 'px' : '60px')
  : (element.styles?.height ? element.styles.height + 'px' : '65px');

  const width = isMobile || !isDesktop
  ? (element.mobileStyles?.width ? element.mobileStyles.width + 'px' : '60px')
  : (element.styles?.width ? element.styles.width + 'px' : '65px');

   const size = isMobile || !isDesktop
  ? (element.mobileStyles?.size ? element.mobileStyles.size + 'px'  : '150px')
  : (element.styles?.size ? element.styles.size + 'px'  : '155px');

  const borderRadius = isMobile || !isDesktop
  ? (element.mobileStyles?.borderRadius ? element.mobileStyles.borderRadius + 'px' : '0px')
  : (element.styles?.borderRadius ? element.styles.borderRadius + 'px' : '0px');

  const marginInline = isMobile || !isDesktop ? (element.mobileStyles.marginInline ?? 'auto') : (element.styles.marginInline ?? 'auto');
  const paddingBlock  = isMobile || !isDesktop ? (element.mobileStyles.paddingBlock ?? '1') + 'px' : (element.styles.paddingBlock ?? '1') + 'px';
  const fontSize = isMobile || !isDesktop ? (element.mobileStyles.fontSize ?? '1') + 'px' : (element.styles.fontSize ?? '1') + 'px';
  
  
  return( 
    <>
        <div className="flex flex-col items-center" style={{paddingBlock}}>
          {title && <p style={{fontFamily: element.styles.fontFamily, fontSize}}>{title}</p>}
          <img src={element.data.url} style={{width, marginInline}} />
        </div>
    </> 
  )
}

const VideoElement = ({element, className})=> {
  const params = useSnapshot(queryParamsStore)
  const {mediaquery} = params?.state
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const isMobile = mediaquery === 'mobile';
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const {styles, mobileStyles} = element

  const elementStyles = {
    paddingBlock: isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
    paddingInline: isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
  }
const picHeight = isMobile || !isDesktop
  ? (element.mobileStyles?.height ? element.mobileStyles.height + 'vh' : '45vh')
  : (element.styles?.height ? element.styles.height + 'vh' : '65vh');

const width = isMobile || !isDesktop
  ? (element.mobileStyles?.width ? element.mobileStyles.width + '%' : '100%')
  : (element.styles?.width ? element.styles.width + '%' : '100%');

const borderRadius = isMobile || !isDesktop
  ? (element.mobileStyles?.borderRadius ? element.mobileStyles.borderRadius + 'px' : '0px')
  : (element.styles?.borderRadius ? element.styles.borderRadius + 'px' : '0px');

const elementPosition = isMobile || !isDesktop
  ? (element.mobileStyles?.position || 'center')
  : (element.styles?.position || 'center');
const animationVariants  = {
  "from-center":{
    initial: { scale: 0.5, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.5, opacity: 0 },
  }
}
const selectedAnimation = animationVariants["from-center"]
  return(
    <>
    <div className={cn("relative", className)} style={elementStyles}>
      <div className="relative cursor-pointer group">
        <img
          src={element.data.url}
          alt={element.data.alt}
          style={{
            maxHeight:picHeight, 
            minHeight:picHeight,
            objectFit:'cover',
            height:'auto',
            borderRadius,
            objectPosition:elementPosition,
            width
          }}
          className="w-full transition-all duration-200 group-hover:brightness-[0.8] ease-out rounded-md shadow-lg border"
        />
        
         <div className="absolute inset-0 flex scale-[0.9] items-center justify-center rounded-2xl transition-all duration-200 ease-out group-hover:scale-100">
          <div className="bg-slate-600/50 flex size-28 items-center justify-center rounded-full">
            <div
              onClick={(e)=> {
                e.stopPropagation();
                setIsVideoOpen(true)
              }}
              className="relative flex size-20 items-center justify-center rounded-full border  shadow-md transition-all duration-300 ease-out hover:scale-110 hover:bg-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
            >
              <Play
                className="size-9 translate-x-0.5 fill-[#FF0000] text-[#FF0000] transition-transform duration-200 group-hover:scale-105"
                style={{
                  filter:
                    "drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06))",
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setIsVideoOpen(false)}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md"
          >
            <motion.div
              {...selectedAnimation}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative w-full max-w-4xl aspect-video mx-4 md:mx-0"
            >
              <motion.button className="absolute -top-16 right-0 text-white text-xl bg-neutral-900/50 ring-1 backdrop-blur-md rounded-full p-2 dark:bg-neutral-100/50 dark:text-black">
                <XIcon className="size-5" />
              </motion.button>
              {<div className="size-full border-2 border-white rounded-2xl overflow-hidden isolate z-[1] relative">
                <iframe
                  src={element.data.videourl || "https://www.youtube.com/embed/invalid_video_id" }
                  className="size-full rounded-2xl"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                ></iframe>
              </div>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </>
  )
}

const ProductImage = ({element})=> {
  const params = useSnapshot(queryParamsStore)
  const {mediaquery} = params?.state
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const isMobile = mediaquery === 'mobile';
  const height = isMobile  || !isDesktop
  ? (element.mobileStyles?.height ? element.mobileStyles.height + 'px' : '600px')
  : (element.styles?.height ? element.styles.height + 'px' : '600px');

  const width = isMobile || !isDesktop
  ? (element.mobileStyles?.width ? element.mobileStyles.width + 'px' : '400px')
  : (element.styles?.width ? element.styles.width + 'px' : '400px');
   const objectFit = isMobile ? (element.mobileStyles.objectFit ?? 'contain') : (element.styles.objectFit ?? 'contain')

  return(
    <img src={element.data.url} alt={element.data.alt ?? ''} style={{width, height, objectFit, aspectRatio:1}} />
  )
}

const PictureList = ({element}) => {
  const params = useSnapshot(queryParamsStore)
  const {mediaquery} = params?.state
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const isMobile = mediaquery === 'mobile';
  const {styles, mobileStyles, data} = element;


  const height = isMobile || !isDesktop
  ? (mobileStyles?.height ? mobileStyles.height + 'vh' : '45vh')
  : (styles?.height ? element.styles.height + 'vh' : '65vh');
 
  const width = isMobile || !isDesktop
  ? (mobileStyles?.width ? mobileStyles.width + '%' : '60%')
  : (styles?.width ? styles.width + '%' : '65%');

const borderRadius = isMobile || !isDesktop
  ? (mobileStyles?.borderRadius ? mobileStyles.borderRadius + 'px' : '0px')
  : (styles?.borderRadius ? styles.borderRadius + 'px' : '0px');

const objectPosition = isMobile || !isDesktop
  ? (mobileStyles?.position || 'center')
  : (styles?.position || 'center'); 
const objectFit = isMobile ? (mobileStyles.objectFit ?? 'cover') : (styles.objectFit ?? 'cover')

const gridStyles = {
  display:'grid',
  gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
  gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'px' : (styles.gap ?? '1') + 'px',
  paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '1') + 'px' : (styles.paddingBlock ?? '1') + 'px',
  paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '1') + 'px' : (styles.paddingInline ?? '1') + 'px',
}

const picStyle = {
  height:'auto',
  maxHeight:height,
  minHeight:height,
  width,
  borderRadius,
  objectFit,
  objectPosition,
  aspectRatio:1,
  marginInline:'auto',
}

  return(
    <> 
      <div style={gridStyles} >
          {data.list.map((img, index)=> (
            <ListPicture key={img.id} {...img} styles={picStyle} sectionid={element.section_id} elementid={element.id} alt={'Picture' - index + 1} />
          ))} 
      </div> 
    </>
  )
}