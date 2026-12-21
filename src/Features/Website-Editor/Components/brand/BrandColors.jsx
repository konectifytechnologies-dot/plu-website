import { useQuery, useQueryClient } from "@tanstack/react-query";
import ColorPalleteCard from "@/Features/Authentication/Components/ui/ColorPaletteCard";
import Editcolor from "@/Features/Website-Editor/Components/brand/ColorEdit";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";
import axios from "@/lib/axios";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useFileUpload } from "@/hooks/use-file-upload";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle, } from "@/components/ui/empty";
import { IconFolderCode, IconPlus } from "@tabler/icons-react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { nanoid } from "nanoid";
import { HexColorPicker } from "react-colorful";
import { getPaletteSync } from "colorthief";
import { AlertCircleIcon } from "lucide-react";
import { IconPencil } from "@tabler/icons-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ImageIcon, XIcon, UploadIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDisclosure, useDidUpdate } from "@mantine/hooks";
import Notiflix from "notiflix";
import Submitbtn from "@/components/reusable/submitbtn";
import { Skeleton } from "@/components/ui/skeleton";




export default function Brandcolors(){
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params.state
    const queryClient = useQueryClient()
    const url = `/api/v2/brand-colors/${siteid}`
    
    const {data:colors, isPending, isLoading, isError, error} = useQuery({
            queryKey:['BRAND_COLORS', {id:siteid}], 
            queryFn:async()=> {
                const {data} = await axios.get(`/api/v2/website/colors/${siteid}`)
                return data;
            }, 

    });
    const isLong = colors?.length >= 1;

    return(
        <>
            <div>
              {isLoading && (
                    <div className="grid grid-cols-1 gap-2">
                        {Array(4)
                            .fill(0)
                            .map((_, index) => (
                               <Card key={index} className="w-full max-w-xs">
                                    <CardHeader>
                                        <Skeleton className="h-4 w-2/3" />
                                        <Skeleton className="h-4 w-1/2" />
                                    </CardHeader>
                                    <CardContent>
                                        <Skeleton className="h-8 w-full" />
                                    </CardContent>
                                </Card>
                        ))}
                    </div>
                )}
                {colors && 
                <>
                {!isLong ? 
                    <>
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon"><IconFolderCode /></EmptyMedia>
                            <EmptyTitle>No Brand Colors Yet</EmptyTitle>
                            <EmptyDescription>You haven&apos;t added any brand colors yet. Add Your brand colors</EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent className="flex-row justify-center gap-2">
                            <AddBrandColors />
                        </EmptyContent>
                    </Empty>
                    </>
                    :
                    <div>
                        {colors.map((color, index)=>(
                            <Editcolor key={color.id} {...color}/>
                        ))}  
                    </div>
                }
                </>
                }
            </div>
        </>
    )
}

const AddBrandColors = ()=> {
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state
    const [activeTab, setActiveTab] = useState('manual')
    const [colors, setColors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [open, handlers] = useDisclosure(false);

    const handleAddcolors = async()=> {
        try{
            const brandcolors = colors.map((color, index)=> {
                return {
                    'variant': index === 0 ? "primary" : index === 1 ? "secondary": "accent",
                    'hex_value':color,
                    'id':index
                }
            })
            const url = `/api/v2/brand-color/create/${siteid}`
            const {data} = await axios.post(url, {colors:brandcolors})
            console.log(data);
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
                setLoading(false);
            }else{
               Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
               queryClient.invalidateQueries(['WEBSITE_COLORS', {id:siteid}]);
               queryClient.invalidateQueries(['BRAND_COLORS', {id:siteid}]);
               handlers.toggle()
               setLoading(false);
            }

        }catch(error){
            console.log(error.message)
        }
    }
    return(
        <>
            <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button><IconPlus />Add Brand Colors</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>Add Brand Colors</DialogTitle>
                    <DialogDescription>Add Your Website Brand colors</DialogDescription>
                </DialogHeader>
                <div>
                <Tabs defaultValue="manual" className="w-full">
                    <TabsList>
                        <TabsTrigger value="manual">Manully Add Colors</TabsTrigger>
                        <TabsTrigger value="logo">Extract From Picture</TabsTrigger>
                    </TabsList>
                    <TabsContent value="manual">
                        <Card>
                        <CardHeader>
                            <CardTitle>Manually Add Brand colors</CardTitle>
                            <CardDescription>Add Your brand colors hex code e.g #000000</CardDescription>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            <AddColors colors={colors} setColors={setColors} />
                        </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="logo">
                        <Card>
                        <CardHeader>
                            <CardTitle>Extract From Picture</CardTitle>
                            <CardDescription>Drag and drop a picture e.g your logo to extract your brand colors from it</CardDescription>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                           <FromLogo colors={colors} setColors={setColors} />
                        </CardContent>
                        </Card>
                    </TabsContent>
                    </Tabs>
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Submitbtn text="Add Colors" type="button" btnfn={handleAddcolors} loading={loading} />
                </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}

const AddColors = ({colors, setColors}) => {
    const [opened, handlers] = useDisclosure(false)
    const [activeId, setActiveId] = useState(null)
    const toggleOpen = (id)=> {
        setActiveId(id)
        handlers.toggle()
    }
    const COLOR_FIELDS = [
            {
                id: nanoid(),
                number:1,
                label: "Primary Color",
            },
            {
                id:nanoid(),
                number:2,
                label: "Secondary Color",
            },
            {
                id:nanoid(),
                number:3,
                label: "Accent Color",
            },
    ];
    console.log(colors);
  const updateColor = (index,value) => {
    setColors((prev) => {
      const updated = [...prev];

      updated[index] = value;

      return updated;
    });
    handlers.toggle()
    setActiveId(null);
  };
    return(
        <>
           <div className="space-y-4">
                {COLOR_FIELDS.map((field, index)=> {
                    const color = colors[index] || "#ffffff";
                    const isActive = field.id === activeId
                    return(
                        <div
                            key={field.id}
                            className="space-y-2"
                        >
                           <label className="text-sm font-medium">{field.label}</label> 
                            <div
                                className="
                                flex
                                items-center
                                gap-2
                                rounded-md
                                bg-background
                                px-3
                                py-2
                                "
                            >
                <Popover open={opened && isActive} onOpenChange={()=>toggleOpen(field.id)} >
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="
                        h-6
                        w-6
                        shrink-0
                        rounded-full
                        border
                        shadow-sm
                      "
                      style={{backgroundColor:color}}
                    />
                  </PopoverTrigger>

                  <PopoverContent
                    align="start"
                    className="
                      w-65
                      rounded-xl
                      p-3
                    "
                  >
                    <HexColorPicker
                      color={color}
                      onChange={(
                        value
                      ) =>
                        updateColor(
                          index,
                          value
                        )
                      }
                      style={{
                        width:
                          "100%",
                      }}
                    />
                    <Input
                  defaultValue={color}
                  placeholder="#000000"
                  onKeyDown={(e) => {
                    if (e.key ==="Enter") {
                      updateColor(index, e.target.value);
                    }
                  }}
                />
                  </PopoverContent>
                </Popover>
                <Button variant="outline" className="w-full" type="button" onClick={()=>toggleOpen(field.id)} >{color}</Button>
                            </div>
                        </div>
                    )
                })}
           </div>
        </>
    )
}

 function FromLogo({colors, setColors}) {
  const maxSizeMB = 10
  const maxSize = maxSizeMB * 1024 * 1024 // 2MB default
  const [loading, setLoading] = useState(false)
  const [palette, setPalette] = useState([]);
  const imgRef = useRef(null);

 
  
  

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
          
          const picColors = palette.map((c)=> {
            return c.hex()
          });
          console.log(picColors)
          setColors(picColors);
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
    setColors([])
  }


  

  return ( 
    <>
    {colors.length >= 1 && <ColorPalleteCard colors={colors} />}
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
      <Button type="button" variant="outline" onClick={removeImg}><IconPencil />Change Logo</Button>
    </div> 
    </> 
  );
}