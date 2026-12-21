import { AlertCircleIcon, ImageIcon, UploadIcon, XIcon } from "lucide-react"

import { useFileUpload } from "@/hooks/use-file-upload"
import { Button } from "../ui/button"
import { useDidUpdate } from "@mantine/hooks"
import { useState } from "react"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useQueryClient } from "@tanstack/react-query"
import { Spinner } from "../ui/spinner"
import { useSnapshot } from "valtio"
import Notiflix from "notiflix"
import axios from "@/lib/axios"
import useQueryParams from "@/hooks/useSearchParams"

export default function FileDropZone({onUpdate = null, folder='properties'}) {
  const queryClient = useQueryClient();
  const {params} = useQueryParams()
  //const {siteid} = params?.state
  const maxSizeMB = 10
  const maxSize = maxSizeMB * 1024 * 1024 // 2MB default
  const [loading, setLoading] = useState(false)

  const [
    { files, isDragging, errors },
    {
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      openFileDialog,
      removeFile,
      getInputProps,
    },
  ] = useFileUpload({
    accept: "image/jpeg,image/jpg,image/png,image/webp,image/gif,image/svg+xml,image/bmp,image/tiff,image/heic,image/heif,image/avif,image/x-icon,video/mp4,video/webm,video/quicktime,video/x-msvideo,video/x-matroska,video/mpeg,video/3gpp,video/x-ms-wmv,video/x-flv,video/ogg,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/plain,text/csv,application/rtf,application/zip,application/x-zip-compressed",
    maxSize, 
  })
  const previewUrl = files[0]?.preview || null
  const fileName = files[0]?.file.name || null

  const uploadimg = async(picture)=> {
    try{
    setLoading(true)
    const formData = new FormData()
    formData.append('file', picture)
    formData.append('folder', folder);
    const url = `/api/file`;
    const {data} = await axios.post(url, formData)
    if(data.code === 3){
      setLoading(false)
      Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
    }else{
        onUpdate && onUpdate(data)
        Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
        setLoading(false);
        removeFile(files[0]?.id)
    }
    }catch(error){
      setLoading(false)
      Notiflix.Notify.failure(`${error.message}`, {position:'center-top'})
      removeFile(files[0]?.id)
    }
  }
  

 useDidUpdate(() => {
  if (previewUrl) {
    const handleUpload = async () => {
      await uploadimg(files[0].file);
    };
    handleUpload();
  }
  }, [previewUrl]);
  

  return ( 
    (<div className="flex flex-col gap-2">
      <div className="relative">
        {/* Drop area */}
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          data-dragging={isDragging || undefined}
          className="border-input data-[dragging=true]:bg-accent/50 has-[input:focus]:border-ring has-[input:focus]:ring-ring/50 relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed p-4 transition-colors has-[input:focus]:ring-[3px]">
          <input {...getInputProps()} className="sr-only" aria-label="Upload image file" />
          {previewUrl ? (
            <>
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <img
                  src={previewUrl}
                  alt={files[0]?.file?.name || "Uploaded image"}
                  className="mx-auto max-h-full rounded object-contain" />
                  
              </div> 
              {loading && 
                <div className="absolute bottom-0 right-0 left-0 w-full">
                  <span className="flex items-center gap-2 bg-white px-2 py-2 text-center mx-auto">
                    <span className="text-muted-foreground font-text tracking-tight text-sm">Uploading...</span>
                    <Spinner size="sm" className="bg-black dark:bg-white" />
                  </span>
                </div>
              }
            </>
          ) : (
            <div
              className="flex flex-col items-center justify-center px-4 py-3 text-center">
              <div
                className="bg-background mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border"
                aria-hidden="true">
                <ImageIcon className="size-4 opacity-60" />
              </div>
              <p className="mb-1.5 text-sm font-sans font-medium">Drop your picture here</p>
              <p className="text-muted-foreground text-base font-figtree">
                SVG, PNG, JPG, PDF, DOC, or GIF (max. {maxSizeMB}MB)
              </p>
              <Button type="button" variant="outline" className="mt-4 font-figtree text-base" onClick={openFileDialog}>
                <UploadIcon className="-ms-1 size-4 opacity-60" aria-hidden="true" />
                Select File
              </Button>
            </div>
          )}
        </div>

        {/*previewUrl && (
          <div className="absolute top-4 right-4">
            <button
              type="button"
              className="focus-visible:border-ring focus-visible:ring-ring/50 z-50 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-[color,box-shadow] outline-none hover:bg-black/80 focus-visible:ring-[3px]"
              onClick={() => removeFile(files[0]?.id)}
              aria-label="Remove image">
              <XIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
        )*/}
      </div>
      {errors.length > 0 && (
        <div className="text-destructive flex items-center gap-1 text-xs" role="alert">
          <AlertCircleIcon className="size-3 shrink-0" />
          <span>{errors[0]}</span>
        </div>
      )}
    </div>)
  );
}
