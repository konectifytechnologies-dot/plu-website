import React, { useState, useEffect } from "react";
import {
  Code2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Info,
  Check,
  Globe,
  Plus,
  MessageSquare,
  ShieldCheck,
  Layers,
  Copy,
  Activity,
  Link,
  Pencil
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useDisclosure } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";
import axios from "@/lib/axios";
import Submitbtn from "@/components/reusable/submitbtn";
import Notiflix from "notiflix";
import { useQueryClient } from "@tanstack/react-query";





// ==========================================
// PARSER & EXTRACTION UTILITY
// ==========================================
export const parseWidgetScript = (raw) => {
  if (!raw || !raw.trim()) {
    return { provider: "Unknown", scriptUrl: null, widgetId: null, rawScript: "", isValid: false };
  }

  let scriptUrl = null;
  let widgetId = null;
  let provider = "Custom Script / Widget";

  // 1. Standard <script src="..."> match
  const srcMatch = raw.match(/<script[^>]+src=["']([^"']+)["']/i);
  if (srcMatch) {
    scriptUrl = srcMatch[1];
  }

  // 2. Tawk.to pattern: s1.src='https://embed.tawk.to/...'
  if (!scriptUrl) {
    const tawkMatch = raw.match(/s1\.src\s*=\s*['"]([^'"]+)['"]/i);
    if (tawkMatch) scriptUrl = tawkMatch[1];
  }

  // 3. Generic JS property match: .src = "..."
  if (!scriptUrl) {
    const jsSrcMatch = raw.match(/\.src\s*=\s*['"]([^'"]+)['"]/i);
    if (jsSrcMatch) scriptUrl = jsSrcMatch[1];
  }

  // 4. Standalone HTTPS URL pasted directly
  if (!scriptUrl && raw.trim().startsWith("http")) {
    scriptUrl = raw.trim();
  }

  // Provider & ID Extraction Logic
  if (scriptUrl || raw) {
    const targetText = (scriptUrl || "") + " " + raw;

    if (targetText.includes("tawk.to")) {
      provider = "Tawk.to Live Chat";
      const tawkIdMatch = targetText.match(/tawk\.to\/([a-zA-Z0-9]+)\/([a-zA-Z0-9]+)/);
      if (tawkIdMatch) widgetId = `${tawkIdMatch[1]}/${tawkIdMatch[2]}`;
    } else if (targetText.includes("facebook.net") || targetText.includes("fbevents.js") || targetText.includes("fbq(")) {
      provider = "Facebook Meta Pixel";
      if (!scriptUrl) scriptUrl = "https://connect.facebook.net/en_US/fbevents.js";
      const pixelMatch = raw.match(/fbq\(['"]init['"]\s*,\s*['"]([0-9]+)['"]\)/);
      if (pixelMatch) widgetId = pixelMatch[1];
    } else if (targetText.includes("googletagmanager.com") || targetText.includes("gtm.js")) {
      provider = "Google Tag Manager";
      const gtmMatch = targetText.match(/id=([A-Z0-9-]+)/);
      if (gtmMatch) widgetId = gtmMatch[1];
    } else if (targetText.includes("crisp.chat")) {
      provider = "Crisp Chat";
      const crispMatch = raw.match(/CRISP_WEBSITE_ID\s*=\s*['"]([^'"]+)['"]/);
      if (crispMatch) widgetId = crispMatch[1];
    } else if (targetText.includes("hotjar.com")) {
      provider = "Hotjar Analytics";
      const hjMatch = raw.match(/hjid\s*:\s*([0-9]+)/);
      if (hjMatch) widgetId = hjMatch[1];
    } else if (targetText.includes("intercom")) {
      provider = "Intercom Chat";
      const intercomMatch = raw.match(/app_id\s*:\s*['"]([^'"]+)['"]/);
      if (intercomMatch) widgetId = intercomMatch[1];
    }
  }

  const isValid = !!scriptUrl && (scriptUrl.startsWith("http://") || scriptUrl.startsWith("https://") || scriptUrl.startsWith("//"));

  return {
    provider,
    scriptUrl,
    widgetId,
    rawScript: raw,
    isValid
  };
};

// ==========================================
// PRESET SAMPLES
// ==========================================
const SAMPLES = {
  tawk: `<script type="text/javascript">
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/6410abc123456789/default';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();
</script>`,
  fbpixel: `<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '987654321012345');
fbq('track', 'PageView');
</script>`,
  crisp: `<script type="text/javascript">
window.$crisp=[];window.CRISP_WEBSITE_ID="a1b2c3d4-e5f6-7890-abcd-ef1234567890";
(function(){d=document;s=d.createElement("script");
s.src="https://client.crisp.chat/l.js";s.async=1;
d.getElementsByTagName("head")[0].appendChild(s);})();
</script>`,
  gtm: `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K9X8L7M');</script>`
};

// ==========================================
// WIDGET SCRIPT DIALOG COMPONENT
// ==========================================
export function AddWebsiteWidget({initialConfig = null}) {
  const params = useSnapshot(queryParamsStore)
  const queryClient = useQueryClient()
  const {siteid} = params?.state;
  const [open, handlers] = useDisclosure(false)
  const [inputMode, setInputMode] = useState("paste");
  const [widgetName, setWidgetName] = useState(initialConfig?.name || "");
  const [rawScript, setRawScript] = useState(initialConfig?.raw_script || "");
  const [manualUrl, setManualUrl] = useState(initialConfig?.src_url || "");
  const [loading, setLoading] = useState(false);
  const [parsedInfo, setParsedInfo] = useState({
    provider: "Unknown",
    scriptUrl: null,
    widgetId: null,
    rawScript: "",
    isValid: false
  });
  const [validationError, setValidationError] = useState(null);

  // Sync state on open or initialConfig change
  useEffect(() => {
    if (open) {
      setWidgetName(initialConfig?.name || "");
      setRawScript(initialConfig?.raw_script || "");
      setManualUrl(initialConfig?.src_url || "");
      setValidationError(null);
    }
  }, [open, initialConfig]);

  // Extract link on raw script change
  useEffect(() => {
    if (inputMode === "paste") {
      const parsed = parseWidgetScript(rawScript);
      setParsedInfo(parsed);

      if (rawScript.trim() && !parsed.scriptUrl) {
        setValidationError("Could not automatically extract a script URL from the code block.");
      } else {
        setValidationError(null);
      }

      // Auto-populate widget name if empty
      if (parsed.provider !== "Custom Script / Widget" && !widgetName) {
        setWidgetName(parsed.provider);
      }
    }
  }, [rawScript, inputMode]);

  const activeScriptUrl = inputMode === "paste" ? parsedInfo.scriptUrl : manualUrl.trim();
  const isSaveDisabled = !widgetName.trim() || !activeScriptUrl;

  const handleSave = async() => {
    if (!activeScriptUrl) {
      setValidationError("A valid script URL is required.");
      return;
    }
    setLoading(true)
    const sendParams = {
        name:widgetName.trim(),
        url: activeScriptUrl,
        code: parsedInfo.widgetId || '',
        raw_script:inputMode === "paste" ? rawScript : undefined,
    }
    const postUrl = initialConfig ? `/api/v2/website/widget/${initialConfig.id}` : `/api/v2/website/widget/${siteid}`;
    const method = initialConfig ? 'patch' : 'post';
    const {data} = await axios({method, url:postUrl, data:sendParams});
    //const {data} = await axios.post(postUrl, sendParams)
    if(data.code === 3){
        setLoading(false);
        Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
    }else{
        setLoading(false);
        Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
        queryClient.invalidateQueries(['WEBSITE_WIDGETS', siteid])
        handlers.toggle()
    }

  
  };

  const handleApplyPreset = (key) => {
    const code = SAMPLES[key];
    setRawScript(code);
    setInputMode("paste");
  };

  const handleClear = () => {
    setRawScript("");
    setManualUrl("");
    setWidgetName("");
    setValidationError(null);
    setParsedInfo({ provider: "Unknown", scriptUrl: null, widgetId: null, rawScript: "", isValid: false });
  };

  return (
    <Dialog open={open} onOpenChange={() => handlers.toggle()}>
        <DialogTrigger asChild>
            <Button className="w-full">
                {initialConfig ? <Pencil /> : <Plus/>}
               {initialConfig ? 'Edit Widget' : 'Add Widget'}
            </Button>
        </DialogTrigger>
      <DialogContent className="sm:max-w-[650px] p-0 overflow-hidden gap-0">
        {/* Header */}
        <DialogHeader className="p-6 pb-4 bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/20 text-blue-400 rounded-xl border border-blue-500/30">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-white leading-tight">
                Add Widget Script
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400 mt-1">
                Paste your embed code. We will extract the script source link to inject it into your app safely.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Mode Selector Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50/80 px-6 pt-3">
          <button
            type="button"
            onClick={() => setInputMode("paste")}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
              inputMode === "paste"
                ? "border-blue-600 text-blue-700 bg-white rounded-t-lg shadow-2xs"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <Code2 className="w-4 h-4" />
            Paste Embed Code
          </button>
          <button
            type="button"
            onClick={() => setInputMode("manual")}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
              inputMode === "manual"
                ? "border-blue-600 text-blue-700 bg-white rounded-t-lg shadow-2xs"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            
            Direct Script URL
          </button>
        </div>

        {/* Dialog Body */}
        <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          {/* Widget Name Field */}
          <div className="space-y-1.5">
            <Label htmlFor="widget-name" className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Widget Identifier Name *
            </Label>
            <Input
              id="widget-name"
              type="text"
              placeholder="e.g. Live Support Chat, Meta Pixel, Hotjar"
              value={widgetName}
              onChange={(e) => setWidgetName(e.target.value)}
              className="h-10 text-sm border-slate-200 focus-visible:ring-blue-500"
            />
          </div>

          {inputMode === "paste" ? (
            <div className="space-y-3">
              {/* Preset Buttons */}
              <div className="flex items-center justify-between">
                <Label htmlFor="widget-code" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Embed Script Snippet *
                </Label>
                <div className="flex items-center gap-1.5 text-[11px]">
                  <span className="text-slate-400 font-medium">Try Sample:</span>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset("tawk")}
                    className="text-blue-600 hover:underline font-semibold cursor-pointer"
                  >
                    Tawk.to
                  </button>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset("fbpixel")}
                    className="text-blue-600 hover:underline font-semibold cursor-pointer"
                  >
                    Meta Pixel
                  </button>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset("crisp")}
                    className="text-blue-600 hover:underline font-semibold cursor-pointer"
                  >
                    Crisp
                  </button>
                </div>
              </div>

              {/* Textarea */}
              <div className="relative">
                <Textarea
                  id="widget-code"
                  rows={6}
                  value={rawScript}
                  onChange={(e) => setRawScript(e.target.value)}
                  placeholder={`<!-- Paste full script here e.g. -->\n<script src="https://embed.tawk.to/xyz/default"></script>`}
                  className="font-mono text-xs p-3.5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 focus-visible:ring-blue-500 resize-none leading-relaxed"
                />
                {rawScript && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleClear}
                    className="absolute top-2 right-2 h-7 px-2 text-slate-400 hover:text-white hover:bg-slate-800 text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </Button>
                )}
              </div>

              {/* Extracted Details Card */}
              {parsedInfo.scriptUrl ? (
                <div className="p-4 rounded-xl bg-emerald-50/90 border border-emerald-200 space-y-2 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span className="text-xs font-bold text-emerald-950">
                        Script Link Extracted Successfully
                      </span>
                    </div>
                    <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-300 text-[10px]">
                      {parsedInfo.provider}
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider">
                      Extracted URL Source
                    </span>
                    <p className="font-mono text-xs text-emerald-950 bg-white/80 p-2 rounded border border-emerald-200/80 break-all select-all">
                      {parsedInfo.scriptUrl}
                    </p>
                  </div>

                  {parsedInfo.widgetId && (
                    <div className="text-xs text-emerald-800 pt-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Detected ID: <strong>{parsedInfo.widgetId}</strong></span>
                    </div>
                  )}
                </div>
              ) : validationError ? (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800 leading-snug">
                    {validationError} Switch to <strong>Direct Script URL</strong> tab if you only have a link.
                  </p>
                </div>
              ) : null}
            </div>
          ) : (
            /* Manual URL Entry Mode */
            <div className="space-y-3">
              <Label htmlFor="manual-url" className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                Direct Script URL (.js) *
              </Label>
              <Input
                id="manual-url"
                type="url"
                value={manualUrl}
                onChange={(e) => setManualUrl(e.target.value)}
                placeholder="https://example.com/widget.js"
                className="font-mono text-xs h-10 border-slate-200 focus-visible:ring-blue-500"
              />
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-slate-400" />
                Provide the direct HTTPS link to the external JavaScript widget file.
              </p>
            </div>
          )}

          {/* Help Notice */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-1">
            <span className="font-semibold text-slate-800 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-blue-600" /> Safe Injection Mode
            </span>
            <p className="text-[11px] leading-relaxed">
              We extract only the external source script URL (`src`) from script tags to prevent inline execution vulnerabilities while maintaining full widget functionality.
            </p>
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
          <Submitbtn 
            text={initialConfig ? 'Save Changes' : 'Save & Enable Widget'}
            type="button"
            btnfn={handleSave}
            loading={loading}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ======================================================
// DEMO / EXAMPLE PAGE INCLUDING WIDGET MANAGEMENT
// ======================================================
export default function WidgetManagerDemoPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [widgets, setWidgets] = useState([
    {
      id: "w-1",
      name: "Tawk.to Live Chat",
      provider: "Tawk.to Live Chat",
      scriptUrl: "https://embed.tawk.to/6410abc123456789/default",
      widgetId: "6410abc123456789/default",
      isEnabled: true,
      createdAt: "2026-09-01T10:00:00Z"
    },
    {
      id: "w-2",
      name: "Facebook Pixel",
      provider: "Facebook Meta Pixel",
      scriptUrl: "https://connect.facebook.net/en_US/fbevents.js",
      widgetId: "987654321012345",
      isEnabled: true,
      createdAt: "2026-09-02T14:30:00Z"
    }
  ]);

  const handleSaveWidget = (newWidgetData) => {
    const newEntry = {
      ...newWidgetData,
      id: `w-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setWidgets((prev) => [newEntry, ...prev]);
  };

  const handleToggleWidget = (id) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isEnabled: !w.isEnabled } : w))
    );
  };

  const handleDeleteWidget = (id) => {
    setWidgets((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 py-10 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600" />
              <h1 className="text-xl font-bold text-slate-900">Website Widget Scripts</h1>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Add third-party widgets like chat tools, conversion pixels, and tracking tags.
            </p>
          </div>

          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" /> Add New Widget Script
          </Button>
        </div>

        {/* Installed Widgets List */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
            Active Installed Widgets ({widgets.length})
          </h2>

          {widgets.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300">
              <Code2 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-700">No widget scripts added yet</p>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                Paste your embed script from Tawk.to, Meta Pixel, or Crisp to activate chat and tracking.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {widgets.map((w) => (
                <Card key={w.id} className="bg-white border-slate-200 shadow-2xs overflow-hidden">
                  <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100 shrink-0">
                        <MessageSquare className="w-5 h-5" />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-slate-900">{w.name}</h3>
                          <Badge
                            variant="outline"
                            className={`text-[10px] px-2 py-0.5 ${
                              w.isEnabled
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-slate-100 text-slate-600 border-slate-200"
                            }`}
                          >
                            {w.isEnabled ? "Active" : "Disabled"}
                          </Badge>
                          <span className="text-xs text-slate-400">• {w.provider}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded border border-slate-200 max-w-md truncate">
                            {w.scriptUrl}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleWidget(w.id)}
                        className={`text-xs font-semibold px-3 h-8 ${
                          w.isEnabled ? "text-amber-700 hover:bg-amber-50" : "text-emerald-700 hover:bg-emerald-50"
                        }`}
                      >
                        {w.isEnabled ? "Disable" : "Enable"}
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteWidget(w.id)}
                        className="text-xs text-red-600 hover:text-red-700 hover:bg-red-50 h-8 px-2.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Widget Script Setup Dialog */}
      <WidgetScriptDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveWidget}
      />
    </div>
  );
}