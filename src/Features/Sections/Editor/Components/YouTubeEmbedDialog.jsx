import { useState, useMemo, useEffect } from "react";
import { CheckCircle, AlertCircle, Play, Video } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDisclosure } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import { updateElements } from "@/db/dbPost";

export default function YouTubeEmbedDialog() {
  const params = useSnapshot(queryParamsStore)
  const {selectedelement} = params?.state 
  const [open, handlers] = useDisclosure(false);
  const [inputUrl, setInputUrl] = useState("");

    const element = useLiveQuery(
        async()=> {
            const element =  await db.elements.get(selectedelement)
            return element
        }, [selectedelement]
    )

    useEffect(()=> {
        if(element && element.data.videourl){
            setInputUrl(element.data.videourl)
        }
    },[element])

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

  const handleSave = async() => {
    if (!isValid || !videoId) return;

    const embedData = {
      videoId,
      videourl: `https://www.youtube.com/embed/${videoId}`,
      //watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
      url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      //rawInput: inputUrl,
    };

    await updateElements(element?.id, 'data', embedData) 
    setInputUrl("");
    handlers.toggle()

  };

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
            className="gap-2 bg-blue-600 hover:bg-red-700 text-white font-figtree text-xs"
            onClick={(e)=> {e.stopPropagation()}}
        >
          <Video className="h-4 w-4" />
          <span>Change Video</span>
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

        <div className="space-y-4 py-2">
          {/* Input Field */}
          <div className="space-y-2">
            <Label htmlFor="youtube-url">YouTube Link or Embed Code</Label>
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
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Save Video
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}