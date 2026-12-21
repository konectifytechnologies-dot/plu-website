import { useState, useEffect } from 'react';
import { X, ArrowRight, MapPin, Check, Code, AlertCircle, ExternalLink } from 'lucide-react';
import { useDisclosure } from '@mantine/hooks';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useSnapshot } from 'valtio';
import { queryParamsStore } from '@/stores/queryParamsStore';
import axios from '@/lib/axios';
import { useQueryClient } from '@tanstack/react-query';
import Notiflix from 'notiflix';
import { Spinner } from '@/components/ui/spinner';

export default function GoogleMapEmbedDialog({existingEmbedCode = ''}) {
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore)
    const { siteid } = params?.state
  const [open, handlers] = useDisclosure(false);
  const [inputCode, setInputCode] = useState('');
  const [extractedSrc, setExtractedSrc] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false)


  // Populate field on edit
  useEffect(() => {
    if (open) {
      setInputCode(existingEmbedCode);
      if (existingEmbedCode) {
        parseAndValidate(existingEmbedCode);
      } else {
        setExtractedSrc('');
        setError('');
      }
    }
  }, [open, existingEmbedCode]);

  // Helper function to extract valid src URL from full iframe or raw URL
  const parseAndValidate = (value) => {
    setError('');
    const trimmed = value.trim();

    if (!trimmed) {
      setExtractedSrc('');
      return false;
    }

    // Case 1: Raw Google Maps Embed URL (starts with http/https)
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      if (trimmed.includes('google.com/maps')) {
        setExtractedSrc(trimmed);
        return true;
      }
    }

    // Case 2: Full <iframe> HTML Tag
    const srcMatch = trimmed.match(/src=["']([^"']+)["']/);
    if (srcMatch && srcMatch[1]) {
      const url = srcMatch[1];
      if (url.includes('google.com/maps')) {
        setExtractedSrc(url);
        return true;
      }
    }

    setError('Invalid Google Maps embed code. Please paste a valid <iframe> code from Google Maps.');
    setExtractedSrc('');
    return false;
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputCode(val);
    if (val.trim()) {
      parseAndValidate(val);
    } else {
      setExtractedSrc('');
      setError('');
    }
  };

  const handleSubmit = async() => {
    if (parseAndValidate(inputCode)) {
        setLoading(true)
    const saveParams =  {
        rawInput: inputCode,
        embedUrl: extractedSrc,
        iframeCode: `<iframe src="${extractedSrc}" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
      }
      const {data} = await axios.patch(`/api/v2/google-map/link/${siteid}`, {embed_url:saveParams.embedUrl})
      console.log(data);
      if (data.code === 3) {
        setLoading(false);
        Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
      } else {
        queryClient.invalidateQueries(['GOOGLE_MAPS', { id: siteid }])
        setLoading(false)
        Notiflix.Notify.success(`${data.message}`, { position: 'center-top' });
        handlers.toggle()
      }
    }
  };

 

  const isEditing = Boolean(existingEmbedCode);

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
        <DialogTrigger asChild>
             <button className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center gap-2 group">
                <svg className="w-4 h-4 bg-white rounded-full p-0.5" viewBox="0 0 24 24">
                <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
                </svg>
                <span>{isEditing ? 'Update Google Map Link' : 'Add Google Map'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[720px] ">
            <DialogHeader>
                <DialogTitle className="bg-gray-50">
                   <div className="flex items-center gap-3 p-4">
                        <div className="p-2.5 bg-red-50 border border-red-100 text-red-600 rounded-xl">
                            <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            {isEditing ? 'Edit Google Map Link' : 'Embed Google Map'}
                        </h2>
                        <p className="text-sm text-gray-500">
                            Paste your Google Maps embed code to add interactive maps to your site.
                        </p>
                        </div>
                    </div>
                </DialogTitle>
            </DialogHeader>
            <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-600 space-y-1.5">
                    <span className="font-bold text-gray-900 flex items-center gap-1.5">
                    <Code className="w-4 h-4 text-gray-700" />
                    How to get your embed code:
                    </span>
                    <ol className="list-decimal list-inside space-y-1 text-gray-500 pl-1">
                    <li>Go to <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-blue-600 underline">Google Maps</a> and search for your Business or Office Location.</li>
                    <li>Click <strong>Share</strong> → Select the <strong>Embed a map</strong> tab.</li>
                    <li>Click <strong>COPY HTML</strong> and paste it into the field below.</li>
                    </ol>
                </div>
                <form id="map-embed-form"  className="space-y-4">
                    <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Google Maps Embed Code / URL <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        rows={3}
                        required
                        value={inputCode}
                        onChange={handleInputChange}
                        placeholder='<iframe src="https://www.google.com/maps/embed?pb=..." width="600" height="450" ...></iframe>'
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-mono text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all leading-relaxed"
                    />
                    </div>

                    {/* Error State */}
                    {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700 font-medium">
                        <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                        <span>{error}</span>
                    </div>
                    )}
                </form>
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Live Map Preview</label>
                    <div className="w-full h-56 bg-gray-100 rounded-xl border border-gray-200 overflow-hidden relative flex items-center justify-center">
                        {extractedSrc ? (
                            <iframe
                            title="Google Map Preview"
                            src={extractedSrc}
                            className="w-full h-full border-0"
                            loading="lazy"
                            allowFullScreen
                            />
                        ) : (
                            <div className="text-center p-6 text-gray-400">
                            <MapPin className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                            <p className="text-xs">
                                Paste a valid Google Maps embed code above to preview the map.
                            </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <DialogFooter className="px-6 py-3 w-full border-gray-100">
                <div className="px-6 py-4 border-t  w-full bg-gray-50 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={()=>handlers.close()}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>
 
                    <button
                        type="button"
                        onClick={handleSubmit}
                        form="map-embed-form"
                        disabled={!extractedSrc}
                        className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 shadow-sm transition-colors flex items-center gap-2"
                    >
                        {loading ? 
                            <><Spinner />Loading...</>
                            :
                            <>
                                <Check className="w-4 h-4" />
                                {isEditing ? 'Update Map' : 'Save & Embed Map'}
                            </>
                        }
                    </button>
                </div>
            </DialogFooter>
        </DialogContent>
    </Dialog>
  );
}