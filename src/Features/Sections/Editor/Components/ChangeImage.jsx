import { useQueryClient, useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"
import { cn } from "@/lib/utils"
import { useDisclosure } from "@mantine/hooks"
import FileDropZone from "@/components/reusable/filedropzone"
import { IconX } from "@tabler/icons-react"
import axios from "@/lib/axios"
import { IconFolderCode } from "@tabler/icons-react"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function ChangeImage({children, filetype='image', handleSelect}){
    const [router] = useSearchParams();
    const siteid = router.get('siteid');
    const queryClient = useQueryClient()
    const {data:images, isLoading} = useQuery({
        queryKey:['WEBSITE_IMAGES', {id:siteid, filetype:'image'}], 
        queryFn:async()=> {
           const {data} = await axios.get(`/api/v2/website/images/${siteid}?filetype=${filetype}`)
           return data;
        },
        initialData:()=>{
              return queryClient.getQueryData(['WEBSITE_IMAGES,', {id:siteid, filetype:'image'}]);
        }
    });

  


    const [opened, handlers] = useDisclosure(false)

    const handlePick = (file)=> {
        handleSelect(file);
        handlers.toggle()
    }
    
    return( 
        <>
            
      <div 
        onClick={(e)=> {
          e.stopPropagation(); 
          handlers.toggle()
        }} 
      >
          {children}
      </div>
    {opened && (
    <>
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-[85vw] max-w-6xl h-[85vh] rounded-xl shadow-xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-bebas text-primary font-medium">Website Media</h2>
          <button
            onClick={(e)=> {
              e.stopPropagation(); 
              handlers.toggle()
            }} 
            className="p-2 rounded-md hover:bg-gray-100"
          >
            <IconX size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          <aside className="w-64 border-r px-4 py-4 flex flex-col gap-4 bg-gray-50">
            {<FileDropZone onUpdate={handlePick} />}
            <div className="border-t pt-4 text-sm text-gray-700 space-y-2">
            </div>
          </aside>

          {/* Image Grid */}
          {images && <main className="flex-1 overflow-y-auto p-6">
            {images.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <IconFolderCode />
                    </EmptyMedia>
                    <EmptyTitle>No Media Found</EmptyTitle>
                    <EmptyDescription>
                      You haven&apos;t uploaded any {filetype === 'video' ? 'videos' : 'images'} yet. Upload your first {filetype}
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent className="flex-row justify-center gap-2">
                      {<FileDropZone onUpdate={handlePick} />}
                  </EmptyContent>
                </Empty>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {images.map((item) => {
                  const isVideo = item.file_type === 'video';
                  return (
                    <div key={item.file_path} className={cn('border border-gray-200 hover:border hover:border-secondary cursor-pointer')} onClick={()=>handlePick(item)}>
                        {isVideo ?
                          <video
                            src={item.file_path}
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            className="h-full w-full object-cover"
                          />
                          :
                          <img src={item.file_path} alt={item.original_name}  className="w-37.5" />
                          }
                    </div>
                  );
                })}
              </div>
            )}
          </main>}
        </div>

        {/* Footer */}
        <div className="border-t px-6 py-4 flex justify-end gap-3">
          <button
            onClick={(e)=> {
              e.stopPropagation(); 
              handlers.toggle()
            }} 
            className="px-4 py-2 rounded-md border text-sm hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
    </>
    )}
        </>
    )
}