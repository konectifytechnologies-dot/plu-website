import { queryParamsStore } from "@/stores/queryParamsStore";
import TextElement from "./text-element";
import MediaComponent from "../../Components/MediaComponent";
import styles from "@/lib/defaultStyles";
import { elementStyles } from "@/lib/defaultStyles";
import { useState } from "react";
import Submitbtn from "@/components/reusable/submitbtn";
import { IconVideo, IconX } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import Notiflix from "notiflix";
import { Video, Play, AlertCircle, CheckCircle } from "lucide-react";
import { useDisclosure } from "@mantine/hooks";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { parseYouTubeSharedLink } from "@/lib/utilFns";
import { sectionStore } from "@/stores/sectionStore";
import { insertSubsection } from "@/db/dbPost";
import { useSnapshot } from "valtio";
import ClickSubsection from "./ClickSubsection";
import { Spinner } from "@/components/ui/spinner";
import axios from "@/lib/axios";
import { Textarea } from "@/components/ui/textarea";

export default function Videolist({ section }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isMobile = mediaquery === 'mobile';
    const { styles, mobileStyles } = section
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const maxWidth = isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const videos = section.section_subsections;

    const sectionStyles = {
        paddingBlock: isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
        gap: isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }


    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        alignItems: isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }
    return (
        <>
            <div className="flex items-center justify-center py-4">
                <AddVideo videos={videos} type={section.type} />
            </div>
            <section style={{ backgroundColor: styles.bg_color }}>
                <div style={{ maxWidth, marginInline: 'auto' }}>
                    <div style={sectionStyles}>
                        {textelements.map((element) => (
                            <TextElement key={element.id} element={element} />
                        ))}
                        <div style={gridStyles}>
                            {videos.map((video, index) => {
                                const element = video.section_elements.find((vid) => vid.type === 'media')
                                const textelements = video.section_elements.filter(element => element.type === 'text');
                                const {styles, mobileStyles} = video;
                                const cardStyles = {
                                    display: isMobile ? (mobileStyles.display ?? 'flex') : (styles.display ?? 'flex'),
                                    backgroundColor:styles.bg_color,
                                    alignItems: isMobile ? (mobileStyles.alignItems ?? 'stretch') : (styles.alignItems ?? 'stretch'),
                                    flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'column') : (styles.flexDirection ?? 'column'),
                                    paddingBlock: isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px',
                                    paddingInline: isMobile ? (mobileStyles.paddingInlinde ?? '0') + 'px' : (styles.paddingInlinde ?? '0') + 'px'
                                }
                                return (
                                    <ClickSubsection key={video.id} id={section.id} subsectionid={video.id}>
                                        <div style={{cardStyles}}>
                                            <div>
                                                <MediaComponent key={index} element={element} mainsection={section.id} />
                                            </div>
                                            <div>
                                                 {textelements.map((element)=> (
                                                    <TextElement key={element.id} mainsection={section.id} element={element} />
                                                ))}
                                            </div>
                                        </div>
                                    </ClickSubsection>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>
            <div className="flex items-center justify-center py-4">
                <AddVideo videos={videos} type={section.type} number={videos.length + 1} />
            </div>
        </>
    )
}

function AddVideo({videos, type, number}) {
  const params = useSnapshot(queryParamsStore)
  const {sectionid, siteid, page, subsection, listItem, filetype, selectedelement} = params?.state 
  const [open, handlers] = useDisclosure(false);
  const [inputUrl, setInputUrl] = useState("");
  const [videoTitle, setVideoTitle] = useState('')
  const [videoDesc, setVideoDesc] = useState('')
  const video = videos.length >= 1 ? videos[0] : null;
  const [loading, setLoading] = useState(false);


  // Helper function to extract a valid YouTube video ID from various paste formats
  const extractYouTubeId = (input) => {
    if (!input || typeof input !== "string") return null;

    const trimmed = input.trim();

    // 1. If user pasted a full <iframe ... src="..." /> embed code
    const iframeSrcMatch = trimmed.match(/src=["']([^"']+)["']/i);
    const targetUrl = iframeSrcMatch ? iframeSrcMatch[1] : trimmed;

    // 2. Regex matching standard YouTube URLs, short URLs, and embed URLs
    const youtubeRegEx =
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;

    const match = targetUrl.match(youtubeRegEx);
    return match && match[1] ? match[1] : null;
  };

  // Dynamically compute YouTube Video ID and validity
  const videoId = useMemo(() => extractYouTubeId(inputUrl), [inputUrl]);
  const isValid = Boolean(videoId);

    const handleSave = async () => {
        if (!isValid || !videoId) return;
        setLoading(true)
        const vid = videos[0]
        const title = vid.section_elements.find((el)=> el.data.style === 'h3')
        const desc = vid.section_elements.find((el)=> el.data.style === 'p')
        const sendParams = {
            page_id: page,
            section_id: sectionid,
            type: 'custom',
            elements: [
                {
                type: 'media',
                content: null,
                position: 1,
                data: {
                    videoId,
                    alt: '',
                    url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
                    videourl: `https://www.youtube.com/embed/${videoId}`,
                    filetype: 'video'
                },
                },
                {
                type: 'text',
                content: null,
                position: 2,
                data:{
                    ...title.data,
                    text:question
                },
                styles:{...title.styles},
                mobileStyles:{...title.mobileStyles},
                },
                // Only include if videoDesc is truthy and not empty
                ...(videoDesc && videoDesc.trim() !== '' ? [{
                type: 'text',
                content: null,
                position: 3,
                data: { text: videoDesc, style: 'p' },
                styles:{...desc.styles},
                mobileStyles:{...desc.mobileStyles},
                }] : [])
            ]
        };
        const url = `/api/v2/create/subsection/${siteid}`;
        const {data} = await axios.post(url, sendParams);
        console.log(data);
        if (data.code === 3) {
            setLoading(false)
            Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
        } else {
            const newSection = await insertSubsection(data.data);
            Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
            setInputUrl("")
            handlers.toggle()
        }
    }
   


  const handleDialogChange = (isOpen) => {
    handlers.toggle()
    if (!isOpen) {
      setInputUrl(""); // Reset input when modal closes
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      {/* Modal Trigger */}
      <DialogTrigger asChild>
        <Button 
            className="gap-2 bg-blue-600 hover:bg-blue-700 text-white"
            onClick={(e)=> {e.stopPropagation()}}
        >
          <Video className="h-4 w-4" />
          <span>Add Video</span>
        </Button>
      </DialogTrigger>

      {/* Modal Content */}
      <DialogContent className="sm:max-w-[560px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <Video className="h-5 w-5 text-red-600" />
            Embed YouTube Video
          </DialogTitle>
          <DialogDescription>
            Paste a YouTube video link or iframe embed code below.
          </DialogDescription>
        </DialogHeader>

        <div className="-mx-4 max-h-[50vh] overflow-y-auto px-4">

          <div>
            <Label htmlFor="youtube-title" className="font-figtree text-sm">Video Title</Label>
            <Input
                id="youtube-title"
                value={videoTitle}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setVideoTitle(e.target.value)}
                className="pr-10"
            />
          </div>
          <div className="py-2">
            <Label htmlFor="youtube-url" className="font-figtree text-sm">Video Description (optional)</Label>
            <Textarea 
                id="youtube-title"
                value={videoDesc}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setVideoDesc(e.target.value)}
                className="pr-10"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="youtube-url" className="font-figtree text-sm">YouTube Link or Embed Code</Label>
            <div className="relative">
              <Input
                id="youtube-url"
                placeholder="https://www.youtube.com/watch?v=... or <iframe ...>"
                value={inputUrl}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setInputUrl(e.target.value)}
                className="pr-10"
              />
              {inputUrl.trim().length > 0 && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  {isValid ? (
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-amber-500" />
                  )}
                </div>
              )}
            </div>
            <p className="text-[11px] text-muted-foreground">
              Supports full URL, short URL (youtu.be), or copied iframe embed code.
            </p>
          </div>

          {/* Live Video Preview Area */}
          <div className="space-y-2">
            <Label>Video Preview</Label>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-slate-950 flex items-center justify-center">
              {isValid ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0`}
                  title="YouTube video preview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-500 gap-2 p-6 text-center">
                  <div className="rounded-full bg-slate-900 p-3">
                    <Play className="h-6 w-6 text-slate-600" />
                  </div>
                  <span className="text-xs">
                    {inputUrl.trim().length > 0
                      ? "Invalid YouTube URL or embed code."
                      : "Enter a valid link to preview the video here."}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            type="button"
            variant="outline"
            onClick={handleDialogChange}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={!isValid}
            className="bg-blue-600 hover:bg-red-700 text-white"
          >
            {loading ? <><Spinner />Loading...</> : <>Save Video</>}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/*const AddVideo = ({ videos, type }) => {
    const { page, siteid, sectionid } = queryParamsStore.state
    const video = videos.length >= 1 ? videos[0] : null;
    const defaultStyles = styles[type].styles
    const elementstyles = elementStyles.media.styles
    const [videourl, setVideourl] = useState('');
    const [imgurl, setImgurl] = useState('')
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    const handlechange = (value) => {
        const vid = parseYouTubeSharedLink(value)
        if (vid.error) {
            setError(vid.error)
        }
        const { embedUrl, thumbnailUrl } = vid;
        setVideourl(embedUrl)
        setImgurl(thumbnailUrl)
    }

    const handleSave = async () => {
        setLoading(true)
        const vid = video && video.section_elements.find((el) => el.type === 'media')
        const params = {
            page_id: page,
            section_id: video ? video.section_id : sectionid,
            section_type_id: video ? video.section_type_id : '_IpkkcdgLkhstYF',
            media_link: '',
            styles: video ? { ...video.styles } : defaultStyles,
            mobileStyles: video ? { ...video.mobileStyles } : defaultStyles,
            elements: [
                {
                    type: 'media',
                    content: null,
                    data: {
                        alt: '',
                        url: imgurl,
                        videourl,
                        filetype: 'video'
                    },
                    styles: vid ? { ...vid.styles } : elementstyles,
                    mobileStyles: vid ? { ...vid.mobileStyles } : elementstyles,

                },

            ]
        }
        const url = `/api/post/subsection?id=${siteid}`
        const data = await sendFormData(params, url, 'POST');
        console.log(data);
        if (data.code === 3) {
            setLoading(false)
            Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
        } else {
            const section = sectionStore.sections.find((sec) => sec.id === data.data.section_id);
            const subsections = section.section_subsections
            const newSection = await insertSubsection(data.data);
            if (newSection.success) { subsections.push(data.data); }
            Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
            setVideourl(null)
            setImgurl(null)
            setLoading(false)
        }
    }
    return (
        <>
            <Dialog>
                <DialogTrigger asChild>
                    <Button size="lg"><IconVideo stroke={1.2} />Add Video</Button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="contents space-y-0 text-left">
                        <DialogTitle className="border-b px-6 py-4 text-base">
                            Add a new Video
                        </DialogTitle>
                        <div className="overflow-y-auto">
                            <DialogDescription asChild>
                                <div className="px-6 py-4">
                                    {videourl && (
                                        <div className="size-full h-[48] py-3 border-2 border-white rounded-2xl overflow-hidden isolate z-[1] relative">
                                            <iframe
                                                src={videourl || "https://www.youtube.com/embed/invalid_video_id"}
                                                className="size-full h-64 rounded-2xl"
                                                allowFullScreen
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            ></iframe>
                                        </div>
                                    )}
                                    <div className="py-4">
                                        <Label>You Tube Video URL <br />
                                            <span>Enter a valid You Tube video url</span>
                                        </Label>
                                        <Input value={videourl} onChange={(e) => handlechange(e.target.value)} />
                                    </div>
                                </div>
                            </DialogDescription>
                            <DialogFooter className="px-6 pb-6 sm:justify-between">
                                <DialogClose asChild>
                                    <Button type="button" variant="destructive"><IconX />Cancel</Button>
                                </DialogClose>
                                <Submitbtn type="button" text="Add Video" loading={loading} btnfn={handleSave} />
                            </DialogFooter>
                        </div>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </>
    )
}*/