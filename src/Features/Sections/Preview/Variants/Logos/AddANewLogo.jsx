import { useState, useEffect } from 'react';
import { X, Upload, Link as LinkIcon, Building2, Check, Image as ImageIcon, AlertCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogDescription
} from "@/components/ui/dialog"
import { useDisclosure } from '@mantine/hooks';
import { ImagePickerModal } from '@/Features/Sections/Editor/Components/ImagePickerModal';
import axios from '@/lib/axios';
import Notiflix from 'notiflix';
import { insertSubsection } from '@/db/dbPost';
import { Spinner } from '@/components/ui/spinner';
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from 'valtio';


export default function ClientLogoDialog({logos, number, existingLogo = null}) {
    const params = useSnapshot(queryParamsStore)
    const { page, sectionid, siteid, subsection } = params?.state
  const [open, handlers] = useDisclosure(false);
  const [clientName, setClientName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [logoUrl, setLogoUrl] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false)

  

  // Handle local image file upload preview
  const handleSelect = (img) => {
    const pic = img.file_path ? img.file_path : img
    setLogoUrl(pic)
  };

  const uploadLogo = async () => {
          try {
              setLoading(true)
              //const media = logo && logo.section_elements.find((el)=> el.type === 'media')
              //const button = logo && logo.section_elements.find((el)=> el.type === 'button')
              const params = {
                  page_id: page,
                  section_id: sectionid,
                  type: 'custom',
                  elements: [
                      {
                        data: { 
                            alt: clientName + 'Logo', 
                            url: logoUrl,
                            link:websiteUrl ? (websiteUrl.startsWith('http') ? websiteUrl : `https://${websiteUrl}`) : '',
                            type: 'image', 
                            filetype: 'logo' 
                        },
                        type: 'media',
                        position: number,
                        content: null,
  
                      },
                  ]
              }
              const url = `/api/v2/create/subsection/${siteid}`;
              const { data } = await axios.post(url, params)
              if (data.code === 3) {
                  setLoading(false)
                  Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
              } else {
                  const newSection = await insertSubsection(data.data);
                  Notiflix.Notify.success(`Logo added successfully`, { position: 'center-top' })
                  setLoading(false)
                  handlers.toggle()
              }
  
          } catch (error) {
              console.log(error)
          }
      }



  const isEditing = Boolean(existingLogo);

  return (
    <>
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
        <DialogTrigger asChild>
         <button 
            className="px-4 py-2 bg-blue-600 cursor-pointer text-white rounded-lg text-sm font-semibold"
            onClick={(e)=> {e.stopPropagation()}}
         >
            + Add Client Logo
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[720px] px-4">
            <DialogHeader className="px-6 py-4 border-b flex-row items-center justify-between">
                <DialogTitle className="text-base font-semibold">
                    <h2 className="text-xl font-bold text-gray-900 font-figtree">Add Logo</h2>
                    <DialogDescription>
                        <p className="text-xs sm:text-sm text-gray-500 font-figtree">
                            Display client and partner logos in your showcase section.
                        </p>
                    </DialogDescription>
                </DialogTitle>
            </DialogHeader>
                <form id="client-logo-form"  className="p-6  max-h-[50vh] overflow-y-auto px-4 space-y-5 flex-1">
                {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{error}</span>
                    </div>
                )}

                {/* Logo Live Preview */}
                {logoUrl && (
                    <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Live Preview
                    </label>
                    <div className="p-6 bg-gray-50/80 rounded-xl border border-gray-200 flex items-center justify-center min-h-[100px]">
                        <img
                        src={logoUrl}
                        alt={clientName || 'Client Logo Preview'}
                        className="max-h-12 max-w-[200px] object-contain grayscale hover:grayscale-0 transition-all"
                        onError={() => setError('Failed to load image from URL. Please check the link.')}
                        />
                    </div>
                    </div>
                )}

                {/* Client Name Input */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Client / Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Acme Corp, Shopify, Google"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                </div>

                {/* Website Link (Optional) */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Client Website URL <span className="text-xs text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                    <LinkIcon className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                    <input
                        type="text"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="https://clientwebsite.com"
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                    </div>
                </div>

                {/* Logo Upload Mode Switcher */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        Company Logo <span className="text-red-500">*</span>
                    </label>
                   
                    </div>

                    {/* Upload Mode: File Input */}
                   <ImagePickerModal handleSelect={handleSelect}>
                        <label className="flex flex-col items-center justify-center p-6 bg-gray-50 hover:bg-gray-100/80 border-2 border-dashed border-gray-200 hover:border-gray-300 rounded-2xl cursor-pointer transition-all group">
                            <div className="p-3 bg-white rounded-full shadow-xs text-gray-500 group-hover:scale-110 transition-transform mb-2">
                            <Upload className="w-5 h-5 text-blue-600" />
                            </div>
                            <p className="text-xs sm:text-sm font-semibold text-gray-700">
                            Click to upload logo
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">
                            SVG, PNG, JPG or WebP (Transparent background recommended)
                            </p>
                        </label>
                   </ImagePickerModal>
                    
                    
                </div>

                
            </form>
            <DialogFooter className="px-6 py-3 border-t bg-card flex items-center justify-between">
                <button
                    type="button"
                    onClick={()=>handlers.close()}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    onClick={uploadLogo}
                    form="client-logo-form"
                    className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-all flex items-center gap-2"
                >
                   {loading ? 
                    <>
                    <Spinner /> Loading...
                    </>
                    :
                    <>
                     <Check className="w-4 h-4" />
                    Add Logo
                    </>
                   }
                </button>
            </DialogFooter>
        </DialogContent>
    </Dialog>

    </>
  );
}