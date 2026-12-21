import { useState } from "react"
import {
  Upload,
  Image as ImageIcon,
  Video,
  FileText,
  Check,
  Search,
  Loader2,
  Play,
  FileIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { useSearchParams } from "react-router"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { useDisclosure } from "@mantine/hooks"
import axios from "@/lib/axios"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import FileDropZone from "@/components/reusable/filedropzone"
import { Skeleton } from "@/components/ui/skeleton"


export function ImagePickerModal({children, handleSelect, filetype='image'}) {
    const [router] = useSearchParams();
    const siteid = router.get('siteid');
    const queryClient = useQueryClient()
  const [selectedUrl, setSelectedUrl] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [open, handlers] = useDisclosure(false);
  const [activeFileType, setActiveFileType] = useState(filetype)

  // Filter images via search bar
  const {data:images, isLoading} = useQuery({
          queryKey:['WEBSITE_IMAGES', {id:siteid, filetype:'image'}], 
          queryFn:async()=> {
             const {data} = await axios.get(`/api/v2/website/images/${siteid}?filetype=${activeFileType}`)
             return data;
          },
          initialData:()=>{
                return queryClient.getQueryData(['WEBSITE_IMAGES,', {id:siteid, filetype:activeFileType}]);
          }
    });


  const setSelectedAsset = (file)=> {
        handleSelect(file);
        handlers.toggle()
    }

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
        <DialogTrigger asChild>
            {children}
        </DialogTrigger>
      <DialogContent className="sm:max-w-[720px]  overflow-y-auto px-4 gap-0 z-50">
        {/* Modal Header */}
        <DialogHeader className="px-6 py-4 border-b flex-row items-center justify-between">
          <DialogTitle className="text-base font-semibold">
            Select or Upload Media
          </DialogTitle>
        </DialogHeader>

        {/* Modal Body */}
        <Tabs defaultValue="library" className="flex-1 flex flex-col min-h-0">
          <div className="px-6 border-b bg-muted/20 flex items-center justify-between">
            <TabsList className="h-10 bg-transparent p-0 gap-4">
              <TabsTrigger
                value="library"
                className="data-[state=active]:bg-blue-100 cursor-pointer data-[state=active]:text-slate-900   data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-md px-1 font-medium text-xs"
              >
                Media Library
              </TabsTrigger>
              <TabsTrigger
                value="upload"
                className="data-[state=active]:bg-blue-100 cursor-pointer data-[state=active]:text-slate-900  data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-md px-1 font-medium text-xs"
              >
                Upload File
              </TabsTrigger>
            </TabsList>
            
          </div>

          {/* TAB 1: Media Library Grid */}
          <TabsContent value="library" className="flex-1 m-0 p-0 min-h-0">
            <div className="px-6 py-2 border-b bg-card flex items-center gap-2">
                <Button
                    variant={activeFileType === "image" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => {setActiveFileType("image")}}
                    className="h-7 text-xs gap-1.5 font-medium"
                >
                    <ImageIcon className="h-3.5 w-3.5 text-muted-foreground" />
                    Images
                </Button>
                <Button
                    variant={activeFileType === "video" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => {
                    setActiveFileType("video")
                    //setSelectedAsset(null)
                    }}
                    className="h-7 text-xs gap-1.5 font-medium"
                >
                    <Video className="h-3.5 w-3.5 text-muted-foreground" />
                    Videos
              </Button>
            </div>
            {isLoading && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 p-1">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div
                        key={i}
                        className="aspect-square rounded-lg border bg-card p-2 flex flex-col justify-between overflow-hidden relative"
                        >
                        {/* Main Thumbnail Placeholder */}
                        <Skeleton className="absolute inset-0 w-full h-full rounded-lg" />

                        {/* Bottom Title Bar Overlay Placeholder */}
                        <div className="relative z-10 mt-auto pt-4">
                            <Skeleton className="h-3 w-3/4 rounded bg-background/60" />
                        </div>
                        </div>
                    ))}
                </div>
            )}
            {images && <ScrollArea className="h-[560px] p-6">
              {images.length > 0 ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                  {images.map((asset) => {
                    //const isSelected = selectedUrl === image.url
                    return (
                      <div
                        key={asset.id}
                        onClick={() => setSelectedAsset(asset)}
                        className={cn("group relative aspect-square rounded-lg border-2 overflow-hidden cursor-pointer transition-all bg-card flex flex-col justify-between p-2")}
                      >
                       {asset.file_type === "image" && (
                          <img
                            src={asset.file_path}
                            alt="Image/Picture"
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        )}
                        {asset.file_type === "video" && (
                          <div className="absolute inset-0 bg-muted flex flex-col items-center justify-center p-2 text-center">
                            <div className="p-2.5 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                              <Play className="h-5 w-5 fill-primary" />
                            </div>
                            <video
                                src={asset.file_path}
                                muted
                                loop
                                playsInline
                                preload="metadata"
                                className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                        
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground text-xs">
                  No images found matching "{searchQuery}"
                </div>
              )}
            </ScrollArea>}
          </TabsContent>

          {/* TAB 2: Drag & Drop File Upload */}
          <TabsContent value="upload" className="flex-1 m-0 p-6 min-h-0">
            {<FileDropZone onUpdate={setSelectedAsset} />}
          </TabsContent>
        </Tabs>

        {/* Modal Footer */}
        <DialogFooter className="px-6 py-3 border-t bg-card flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}