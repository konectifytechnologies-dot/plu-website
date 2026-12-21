import { useState, useEffect } from "react";
import {
  BarChart3,
  CheckCircle2,
  Code2,
  AlertCircle,
  Sparkles,
  HelpCircle,
  Trash2,
  Settings2,
  Check,
  ExternalLink,
  Info,
  Plus,
} from "lucide-react";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useDisclosure } from "@mantine/hooks";
import { Spinner } from "@/components/ui/spinner";
import axios from "@/lib/axios";
import Notiflix from "notiflix";
import useQueryParams from "@/hooks/useSearchParams";
import { useQueryClient } from "@tanstack/react-query";



// Utility: Extract GA Measurement ID (GA4: G-XXXXXXXX, UA: UA-XXXXX-X, AW: AW-XXXXXX)
export const extractGaMeasurementId = (scriptString) => {
  if (!scriptString) return null;

  const ga4Pattern = /(G-[A-Z0-9]{4,15})/i;
  const legacyPattern = /(UA-\d+-\d+)/i;
  const adsPattern = /(AW-\d+)/i;

  const match =
    scriptString.match(ga4Pattern) ||
    scriptString.match(legacyPattern) ||
    scriptString.match(adsPattern);

  return match ? match[1].toUpperCase() : null;
};

// Sample GA4 tag snippet for quick testing
const SAMPLE_GA_SCRIPT = `<script async src="https://www.googletagmanager.com/gtag/js?id=G-9X7B2K4L1M"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-9X7B2K4L1M');
</script>`;

export function GoogleAnalyticsDialog({initialConfig = null}) {
  const {params} = useQueryParams()
  const queryClient = useQueryClient()
  const [open, handlers] = useDisclosure(false);
  const [inputMode, setInputMode] = useState("paste");
  const [rawScript, setRawScript] = useState(initialConfig?.raw_script || "");
  const [extractedId, setExtractedId] = useState(initialConfig?.embed_code || "");
  const [manualId, setManualId] = useState(initialConfig?.embed_code || "");
  const [validationError, setValidationError] = useState(null);
  const [loading, setLoading] = useState(false)

  // Sync state when initialConfig or isOpen changes
  useEffect(() => {
    if (open) {
      setRawScript(initialConfig?.raw_script || "");
      setExtractedId(initialConfig?.embed_code || "");
      setManualId(initialConfig?.embed_code || "");
      setValidationError(null);
    }
  }, [open, initialConfig]);

  // Auto-extract ID whenever script input changes
  useEffect(() => {
    if (inputMode === "paste" && rawScript.trim()) {
      const detected = extractGaMeasurementId(rawScript);
      if (detected) {
        setExtractedId(detected);
        setValidationError(null);
      } else {
        setExtractedId("");
        setValidationError(
          "Could not automatically detect a Measurement ID (G-XXXXXXXX) in the pasted code."
        );
      }
    } else if (inputMode === "paste" && !rawScript.trim()) {
      setExtractedId("");
      setValidationError(null);
    }
  }, [rawScript, inputMode]);

  const activeId = inputMode === "paste" ? extractedId : manualId.trim();

  const handleSave = async() => {
    if (!activeId) {
      setValidationError("A valid Measurement ID (e.g., G-XXXXXX) is required.");
      return;
    }
    setLoading(true);
    const sendParams = {
        name:'Google-Analytics',
        url:  '',
        code:activeId,
        raw_script:inputMode === "paste" ? rawScript : ""
    }
    const postUrl = initialConfig ? `/api/v2/google-analytics/${initialConfig?.id}` : `/api/v2/google-analytics/${params?.siteid}`;
    const method = initialConfig ? 'patch' : 'post';
    const {data} = await axios({method, url:postUrl, data:sendParams});
    console.log(data)
    if(data.code === 3){
        setLoading(false);
        Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
    }else{
        Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
        queryClient.invalidateQueries('SINGLE_WEBSITE', {id:params?.siteid})
        handlers.toggle();
    }
  };

  const handleInsertSample = () => {
    setRawScript(SAMPLE_GA_SCRIPT);
    setInputMode("paste");
  };

  const handleClear = () => {
    setRawScript("");
    setExtractedId("");
    setManualId("");
    setValidationError(null);
  };

  return (
    <Dialog open={open} onOpenChange={() => handlers.toggle()}>
        <DialogTrigger asChild>
            <Button size="lg" className="hover:bg-slate-800 text-white font-medium text-base rounded-xl shadow-xs transition-colors shrink-0 gap-2 cursor-pointer">
                {initialConfig ? <Settings2 className="w-4 h-4" /> : <Plus />}
                {initialConfig ? 'Manage Connection' : 'Connect Google Analytics'}
            </Button>
        </DialogTrigger>
      <DialogContent className="sm:max-w-[620px] p-0 overflow-hidden gap-0">
        {/* Header */}
        <DialogHeader className="p-6 pb-4 bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-white leading-tight">
                Google Analytics Setup
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400 mt-1">
                Track visitors, pageviews, and online store events automatically.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Input Mode Selector Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50/80 px-6 pt-3">
          <button
            type="button"
            onClick={() => setInputMode("paste")}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
              inputMode === "paste"
                ? "border-amber-600 text-amber-700 bg-white rounded-t-lg shadow-2xs"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <Code2 className="w-4 h-4" />
            Paste Google Tag Script
          </button>
          <button
            type="button"
            onClick={() => setInputMode("manual")}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
              inputMode === "manual"
                ? "border-amber-600 text-amber-700 bg-white rounded-t-lg shadow-2xs"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <Settings2 className="w-4 h-4" />
            Enter Measurement ID
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          {inputMode === "paste" ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="ga-script" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Paste Google Tag (gtag.js) Script *
                </Label>
                <button
                  type="button"
                  onClick={handleInsertSample}
                  className="text-xs text-amber-700 hover:text-amber-800 font-medium hover:underline flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  Paste Sample Script
                </button>
              </div>

              <div className="relative">
                <Textarea
                  id="ga-script"
                  rows={6}
                  value={rawScript}
                  onChange={(e) => setRawScript(e.target.value)}
                  placeholder={`<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag('js', new Date());\n  gtag('config', 'G-XXXXXXXXXX');\n</script>`}
                  className="font-mono text-xs p-3.5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 focus-visible:ring-amber-500 resize-none leading-relaxed"
                />
                {rawScript && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleClear}
                    className="absolute top-2 right-2 h-7 px-2 text-slate-400 hover:text-white hover:bg-slate-800 text-xs flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </Button>
                )}
              </div>

              {/* Status Banner */}
              {extractedId ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-emerald-900">
                        Measurement ID Extracted Successfully
                      </p>
                      <p className="text-xs text-emerald-700">
                        We detected ID:{" "}
                        <span className="font-mono font-bold bg-emerald-100 px-2 py-0.5 rounded text-emerald-950 border border-emerald-300">
                          {extractedId}
                        </span>
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-1 bg-emerald-200/60 text-emerald-800 rounded-md">
                    Valid GA4
                  </span>
                </div>
              ) : validationError ? (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800 leading-snug">
                    {validationError}
                  </p>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <Label htmlFor="manual-id" className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 block">
                  GA4 Measurement ID *
                </Label>
                <Input
                  id="manual-id"
                  type="text"
                  value={manualId}
                  onChange={(e) => {
                    setManualId(e.target.value.toUpperCase());
                    setValidationError(null);
                  }}
                  placeholder="e.g. G-9X7B2K4L1M"
                  className="font-mono text-sm uppercase h-11 border-slate-200 focus-visible:ring-amber-500"
                />
                <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-slate-400" />
                  GA4 Measurement IDs start with <strong>"G-"</strong> followed by alphanumeric characters.
                </p>
              </div>

              {validationError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-xs text-red-700">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}
            </div>
          )}

          {/* Guide Section */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between text-slate-800 font-semibold text-xs">
              <span className="flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-amber-600" />
                Where do I find my Google Analytics script?
              </span>
              <a
                href="https://analytics.google.com"
                target="_blank"
                rel="noreferrer"
                className="text-amber-700 hover:text-amber-800 text-[11px] font-medium flex items-center gap-1 hover:underline"
              >
                Analytics Console <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <ol className="text-xs text-slate-600 space-y-1 pl-5 list-decimal leading-relaxed">
              <li>Open Google Analytics and click <strong>Admin</strong>.</li>
              <li>Go to <strong>Data Streams</strong> and select your Web Stream.</li>
              <li>Under <strong>Tag Instructions</strong>, choose <strong>View Tag Instructions</strong> to copy the snippet.</li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            onClick={()=>handlers.close()}
            className="text-xs font-semibold text-slate-600 hover:text-slate-800"
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={handleSave}
            disabled={!activeId}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-5 h-10 rounded-xl"
          >
            {loading ? 
                <><Spinner /> Loading...</>
                :
                <>
                    <Check className="w-4 h-4 mr-1.5" />
                    Save & Enable Analytics
                </>
            }
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}