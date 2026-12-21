import { useDidUpdate, useDisclosure } from "@mantine/hooks";
import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";
import { useWebsiteData } from "../../hooks/usePersistentWebsiteData";
import { nanoid } from "nanoid";
import ColorPalleteCard from "../ui/ColorPaletteCard";
import { AlertCircleIcon, ImageIcon, UploadIcon, XIcon } from "lucide-react"
import { useFileUpload } from "@/hooks/use-file-upload"
import { Spinner } from "@/components/ui/spinner";
import { IconPencil } from "@tabler/icons-react";
import Notiflix from "notiflix";
import Submitbtn from "@/components/reusable/submitbtn";
import { getPaletteSync } from "colorthief";
import axios from "@/lib/axios";



export default function WebsiteColors(){
    return( 
        <>
            <div >
                <div className="py-4 text-center">
                    <h2 className="font-figtree text-primary text-4xl font-medium">Website Brand Colors</h2>
                    <p className="mx-auto text-muted-foreground py-2 max-w-3/5 font-sans text-base md:text-xl"> Add Your logo here to extract your brand colors from it</p>
                </div>
                <FileDropZone />
            </div>
        </>
    )
}


 function FileDropZone() {
  const {store, updateField, setBrandPalette} = useWebsiteData();
  const maxSizeMB = 10
  const maxSize = maxSizeMB * 1024 * 1024 // 2MB default
  const [loading, setLoading] = useState(false)
  const [palette, setPalette] = useState([]);
  const imgRef = useRef(null);

  const createBrandcolors = (colors)=> {
        const brandcolors = [
            {id:nanoid(), color_variant:'primary', hex_value:colors[0]},
            {id:nanoid(), color_variant:'secondary', hex_value:colors[1]},
            {id:nanoid(), color_variant:'accent', hex_value:colors[2]},
        ]
        console.log(colors);
        setBrandPalette(brandcolors)
  }
  
  

  const [error, setError] = useState(null);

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
    accept: "image/svg+xml,video/mp4, video/webm, image/png,image/jpeg,image/jpg,image/gif,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    maxSize, 
  })
  const previewUrl = files[0]?.preview || null
  const fileName = files[0]?.file.name || null

   const handleFileChange = (file) => { 
    if (!file) return;

    setLoading(true);
    setError(null);
    //setDominant(null);
    setPalette([]);

    const reader = new FileReader();

    reader.onload = () => {
      const img = imgRef.current;
      if (!img) return;

      img.src = reader.result;

      img.onload = () => {
        try {
          const palette = getPaletteSync(img, {colorCount: 3});
          const colors = palette.map((c)=> {
            return c.hex()
          });
          console.log(colors);
          setPalette(colors);
          createBrandcolors(colors)
        } catch {
          setError("Failed to extract colors");
        } finally {
          setLoading(false);
        }
      };
    };

    reader.onerror = () => {
      setError("Failed to read image file");
      setLoading(false);
    };

    reader.readAsDataURL(file);
  };
  

  useDidUpdate(()=> {
    if(previewUrl){
        handleFileChange(files[0].file)
    }
  },[previewUrl])

  const removeImg = ()=> {
    removeFile(files[0]?.id)
    setPalette([])
    setBrandPalette(null)
  }

  const uploadimg = async()=> {
    if(!previewUrl) return
      try{
      setLoading(true)
      const picture = files[0].file;
      const originalname = picture.name;
      const images = ['jpg', 'png', 'PNG', 'JPEG', 'jpeg', 'JPG', 'webp', 'gif', 'svg']
      const filetype = originalname.split('.').pop(); // get file extension
      const filesize = (picture.size / (1024 * 1024)).toFixed(2); // file size in MB
      const mimetype = picture.type;
      const formData = new FormData();
      formData.append('file', picture)
      const url = `/api/v2/upload`;
      const {data} = await axios.post(url, formData)
      console.log(data);
      if(data.code === 3){
        setLoading(false)
        console.log(data)
      }else{
        const params = {filetype:'image', originalname, filepath:data.picture, filesize:parseFloat(filesize), mimetype}
        setLoading(false)
        updateField('data.logo', data.picture)
        updateField('data.logoData', params)
        Notiflix.Notify.success(`Logo uploaded successfully`, {position:'center-top'})
      }
      }catch(error){
        setLoading(false)
        Notiflix.Notify.failure(`${error.message}`, {position:'center-top'})
        removeFile(files[0]?.id)
      }
    }
  

  return ( 
    <>
    {palette.length >= 1 && <ColorPalleteCard colors={palette} />}
    <div className="flex flex-col gap-2">
        <img ref={imgRef} alt="image" className="hidden" />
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
              <p className="mb-1.5 text-sm font-medium">Drop your file here</p>
              <p className="text-muted-foreground text-xs">
                SVG, PNG, JPG, PDF, DOC, or GIF (max. {maxSizeMB}MB)
              </p>
              <Button variant="outline" className="mt-4" onClick={openFileDialog}>
                <UploadIcon className="-ms-1 size-4 opacity-60" aria-hidden="true" />
                Select File
              </Button>
            </div>
          )}
        </div>

        {previewUrl && (
          <div className="absolute top-4 right-4">
            <button
              type="button"
              className="focus-visible:border-ring focus-visible:ring-ring/50 z-50 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-[color,box-shadow] outline-none hover:bg-black/80 focus-visible:ring-[3px]"
              onClick={removeImg}
              aria-label="Remove image">
              <XIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      {errors.length > 0 && (
        <div className="text-destructive flex items-center gap-1 text-xs" role="alert">
          <AlertCircleIcon className="size-3 shrink-0" />
          <span>{errors[0]}</span>
        </div>
      )}
      
    </div>
    <div className="py-2 flex items-center gap-2">
      <Submitbtn text="Upload Logo" type="button" btnfn={uploadimg} loading={loading} />
      <Button type="button" variant="outline" onClick={removeImg}><IconPencil />Change Logo</Button>
    </div> 
    </> 
  );
}
