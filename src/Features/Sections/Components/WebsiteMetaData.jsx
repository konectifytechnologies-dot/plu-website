import { useEffect, useState } from 'react';
import {
  Globe,
  Image as ImageIcon,
  Link2,
  FileText,
  Upload,
  X,
  Sparkles,
  Search,
} from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import TextInput from '@/components/ui/textinput';
import { Textarea } from '@/components/ui/textarea';
import { useDisclosure } from '@mantine/hooks';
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
import Submitbtn from '@/components/reusable/submitbtn';
import { ImagePickerModal } from '../Editor/Components/ImagePickerModal';
import { useSnapshot } from 'valtio';
import { queryParamsStore } from '@/stores/queryParamsStore';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { IconSettings2 } from '@tabler/icons-react';
import Notiflix from 'notiflix';
import { GenerateWithAi } from './SiteMetadata';


export default function WebsiteMetaData() {
  const params = useSnapshot(queryParamsStore)
  const queryClient = useQueryClient()
  const { name, siteid } = params?.state;
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    meta_title: '',
    meta_description: '',
    canonical_url: '',
    og_image:  '',
    favicon:  '',
  });

    const { data, isLoading } = useQuery({
        queryKey: ['WEBSITE_METADATA', { id: siteid }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/website/metadata/${siteid}`)
            return data;
        },
        enabled: !!siteid,
    });

    useEffect(()=> {
        if(data){
            const metadata = {
                meta_title: data.meta_data ? data.meta_data.title : name,
                meta_description: data.meta_data ? data.meta_data.description : '',
                og_image: data.meta_data ? data.meta_data.og_image : null,
                favicon: data.meta_data ? data.meta_data.favicon : null,
                canonical_url: data.meta_data ? (data.meta_data.canonical ? data.meta_data.canonical.replace(/^https?:\/\//, '') : data.weburl) : data.weburl,
            }
            setFormData(metadata)
        }
    },[data])


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOgImageUpload = (img) => {
    const pic = img.file_path ? img.file_path : img
    setFormData((prev) => ({ ...prev, og_image: pic }));
    
  };

  const handleFaviconUpload = (img) => {
    const pic = img.file_path ? img.file_path : img
    setFormData((prev) => ({ ...prev, favicon: pic }));
    
  };

  const setFromAi = (description) => {
    setFormData((prev) => ({ ...prev, meta_description: description }));
  }

  const setTitleFromAi = (title)=> {
    setFormData((prev) => ({ ...prev, meta_title: title }));
  }

  const handleSubmit = async() => {
    try{
        setLoading(true)
        const url = `/api/v2/website/metadata/${siteid}`
        const sendParams = {
            title:formData.meta_title,
            description:formData.meta_description,
            og_image:formData.og_image,
            favicon:formData.favicon,
            canonical: formData.canonical_url
        }
        const { data } = await axios.patch(url, { meta_data: sendParams });
        console.log(data);
        if (data.code === 3) {
            setLoading(false)
            Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
        } else {
            setLoading(false)
            queryClient.invalidateQueries(['WEBSITE_METADATA', { id: siteid }])
            Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
            handlers.toggle()
        }
    }catch(error){
        console.log(error);
    }
  };

  return (
    <Dialog isOpen={open} onOpenChange={()=>handlers.toggle()}>
        <DialogTrigger asChild>
            <Button type="button" size="lg" className="font-figtree text-sm">
                <IconSettings2 />Site MetaData
            </Button>
        </DialogTrigger>
       <DialogContent className="sm:max-w-180">
        <DialogHeader className="px-6 py-4 border-b flex-row items-center justify-between">
            <DialogTitle className="text-base w-full font-semibold">
            <div className="flex w-full items-center  justify-between gap-2">
                <div className='flex items-center gap-2'>
                  <Globe className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-figtree font-semibold text-foreground">SEO & Metadata Settings</h2>
                </div>
                <GenerateWithAi 
                  setDescription={(value)=>setFromAi(value)}
                  setTitle={(value)=> setTitleFromAi(value)}
                />
            </div>
            </DialogTitle>
        </DialogHeader>
      <div className="-mx-4 max-h-[50vh] overflow-y-auto px-4">
      <form className="mt-4 px-4 py-4 space-y-6">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="meta_title" className="font-figtree">Meta Title</Label>
            <span className="text-xs text-muted-foreground font-figtree">
              {formData.meta_title.length}/60 chars
            </span>
          </div>
          <Input
            id="meta_title"
            name="meta_title"
            placeholder="e.g. Disqav - Modern E-Commerce Store Builder"
            value={formData.meta_title}
            onChange={handleChange}
            maxLength={70}
          />
        </div>

      
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="meta_description" className="font-figtree">Meta Description</Label>
            {/*<span className="text-xs text-muted-foreground">
              {formData.meta_description.length}/160 chars
            </span>*/}
          </div>
          <Textarea
            id="meta_description"
            name="meta_description"
            rows={3}
            //placeholder="e.g. Build, launch, and manage your online store with customizable dynamic routes, fast delivery options, and secure payments."
            value={formData.meta_description}
            onChange={handleChange}
            maxLength={200}
          />
        </div>

       
        <div className="space-y-1.5">
          <Label htmlFor="canonical_url" className="flex items-center gap-1.5 font-figtree">
            <Link2 className="h-3.5 w-3.5 text-muted-foreground" />
            Canonical URL
          </Label>
          <Input
            id="canonical_url"
            name="canonical_url"
            type="url"
            placeholder="https://yourdomain.com"
            value={formData.canonical_url}
            onChange={handleChange}
          />
        </div>

       
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          
       
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 font-figtree">
              <ImageIcon className="h-3.5 w-3.5 text-muted-foreground" />
              Open Graph Image (Social Sharing)
            </Label>
            
            <div className="relative border-2 border-dashed border-input rounded-lg p-3 flex flex-col items-center justify-center bg-muted/20 hover:bg-muted/40 transition-colors h-32">
              {formData.og_image ? (
                <div className="relative w-full h-full rounded overflow-hidden group">
                  <img
                    src={formData.og_image}
                    alt="OG Preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, og_image: '' }))}
                    className="absolute top-1 right-1 bg-background/80 p-1 rounded-full  text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <ImagePickerModal handleSelect={handleOgImageUpload}>
                    <label className="flex flex-col items-center justify-center cursor-pointer w-full h-full">
                    <Upload className="h-5 w-5 text-muted-foreground mb-1" />
                    <span className="text-xs font-medium text-foreground font-figtree">Upload OG Image</span>
                    <span className="text-[10px] text-muted-foreground mt-0.5 font-figtree">1200 x 630px recommended</span>
                    </label>
                </ImagePickerModal>
              )}
            </div>
          </div>

       
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-muted-foreground" />
              Favicon Icon
            </Label>

            <div className="relative border-2 border-dashed border-input rounded-lg p-3 flex flex-col items-center justify-center bg-muted/20 hover:bg-muted/40 transition-colors h-32">
              {formData.favicon ? (
                <div className="relative flex items-center justify-center h-full w-full group">
                  <img
                    src={formData.favicon}
                    alt="Favicon Preview"
                    className="h-10 w-10 object-contain rounded border border-border p-1 bg-background shadow-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, favicon: '' }))}
                    className="absolute top-1 right-1 bg-background/80 p-1 rounded-full text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <ImagePickerModal handleSelect={handleFaviconUpload}>
                    <label className="flex flex-col items-center justify-center cursor-pointer w-full h-full">
                    <Upload className="h-5 w-5 text-muted-foreground mb-1" />
                    <span className="text-xs font-medium text-foreground">Upload Favicon</span>
                    <span className="text-[10px] text-muted-foreground mt-0.5">PNG or ICO (32x32px)</span>
                    </label>
                </ImagePickerModal>
              )}
            </div>
          </div>

        </div>

       
        <div className="space-y-1.5 pt-2">
          <Label className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Search className="h-3.5 w-3.5" />
            Search Engine Result Preview
          </Label>
          <div className="rounded-lg border border-border p-4 bg-muted/30 space-y-1 font-sans">
            <p className="text-xs text-emerald-700 truncate font-mono">
              {formData.canonical_url || 'https://yourdomain.com'}
            </p>
            <p className="text-base font-medium text-blue-600 line-clamp-1 hover:underline cursor-pointer">
              {formData.meta_title || 'Your Store Page Title'}
            </p>
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {formData.meta_description ||
                'Configure your website meta description to see how it appears on Google search results.'}
            </p>
          </div>
        </div>
      </form>
      </div>
        <DialogFooter>
            <Button type="button" variant="outline" onClick={()=>handlers.toggle()}>
                Cancel
            </Button>
            <Submitbtn text="Save Changes" type="button" btnfn={handleSubmit} loading={loading} />
          
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}