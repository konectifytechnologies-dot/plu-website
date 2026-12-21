import { useState, useEffect, useMemo } from "react";
import { 
  FileText, 
  Globe, 
  Mail, 
  Phone, 
  MessageSquare, 
  ExternalLink,
  Search,
  Check,
  Loader2, AlertCircle, 
  Link
} from "lucide-react";
import axios from "@/lib/axios";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { IconLink } from "@tabler/icons-react";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useQuery } from "@tanstack/react-query";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import { updateElements } from "@/db/dbPost";

// --- Sample Site Pages Data ---





function WixStylePageSelector({element, onSelectLink }) {
  const params = useSnapshot(queryParamsStore);
  const { selectedelement, siteid, listItem } = params?.state || {};
  const [pageType, setPageType] = useState("main_page"); // 'main_page' | 'sub_page'
  const [selectedParentId, setSelectedParentId] = useState("");
  const [selectedPageUrl, setSelectedPageUrl] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // 1. Fetch Pages Data via React Query
  const {
    data: pages = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: [
      "WEBSITE_PAGES",
      { type: "main_page", belongs_to: "null", query: searchQuery, id: siteid },
    ],
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/v2/pages/${siteid}?type=main_page&for=null&query=${searchQuery}`
      );
      return data;
    },
    enabled: !!siteid,
  });

  // 2. Filter Main Pages with Subpages available
  const mainPagesWithSub = useMemo(() => {
    if (!Array.isArray(pages)) return [];
    return pages.filter(
      (page) => Array.isArray(page.sub_pages) && page.sub_pages.length > 0
    );
  }, [pages]);

  useEffect(()=> {
    if(listItem){
      const link = element.data.list.find((item)=> item.id === listItem);
      setSelectedPageUrl(link.link)
    }else{
      setSelectedPageUrl(element.data.link)
    }
  },[element, listItem])
  // 3. Auto-select initial parent page when switching to sub_page tab
  useEffect(() => {
    if (pageType === "sub_page" && mainPagesWithSub.length > 0) {
      if (!selectedParentId || !mainPagesWithSub.some((p) => p.id === selectedParentId)) {
        setSelectedParentId(mainPagesWithSub[0].id);
      }
    }
  }, [pageType, mainPagesWithSub, selectedParentId]);

  // 4. Derive current displayed subpages
  const currentSubPages = useMemo(() => {
    if (pageType !== "sub_page" || !selectedParentId) return [];
    const parent = pages.find((p) => p.id === selectedParentId);
    return parent?.sub_pages || [];
  }, [pages, pageType, selectedParentId]);

  // 5. Apply client-side search filtering if API returns un-filtered nested lists
  const displayedPages = useMemo(() => {
    const listToFilter = pageType === "main_page" ? pages : currentSubPages;
    if (!searchQuery.trim()) return listToFilter;

    return listToFilter.filter((page) =>
      page.name?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [pageType, pages, currentSubPages, searchQuery]);

  // 6. Handle selection
  const handlePageSelect = (page) => {
    console.log(page);
    setSelectedPageUrl(page.page_link);
    if (onSelectLink) {
    const update = {
        link:page.page_link, 
        redirect_to:"page", 
        message:'',
        variant:'link',
        message:'',
        target:null
    }
      onSelectLink(update);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search pages..."
          value={searchQuery}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-md border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600"
        />
      </div>

      {/* Page Type Switcher */}
      <div className="flex rounded-md bg-slate-100 p-1 text-xs font-medium text-slate-600">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPageType("main_page");
          }}
          className={`flex-1 rounded-sm py-1.5 transition ${
            pageType === "main_page"
              ? "bg-white text-slate-900 shadow-sm font-semibold"
              : "hover:text-slate-900"
          }`}
        >
          Main Pages
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPageType("sub_page");
          }}
          className={`flex-1 rounded-sm py-1.5 transition ${
            pageType === "sub_page"
              ? "bg-white text-slate-900 shadow-sm font-semibold"
              : "hover:text-slate-900"
          }`}
        >
          Subpages
        </button>
      </div>

      {/* Parent Page Dropdown (Shown only when in Subpages view) */}
      {pageType === "sub_page" && (
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500">
            Select Parent Page
          </label>
          {mainPagesWithSub.length >= 1 ? (
            <select
              value={selectedParentId}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => {
                e.stopPropagation()
                setSelectedParentId(e.target.value)
              }}
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            >
              {mainPagesWithSub.map((main) => (
                <option key={main.id} value={main.id}>
                  {main.name} ({main.sub_pages?.length || 0} subpages)
                </option>
              ))}
            </select>
          ) : (
            <div className="rounded-md bg-slate-50 p-2.5 text-xs text-slate-500 border border-slate-200">
              No main pages with subpages found.
            </div>
          )}
        </div>
      )}

      {/* Target Pages Selection List */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-500">
          {pageType === "main_page" ? "Which main page?" : "Which subpage?"}
        </label>

        <div className="max-h-48 min-h-[120px] overflow-y-auto rounded-md border border-slate-200 bg-white p-1">
          {/* Loading State */}
          {isLoading && (
            <div className="flex h-28 items-center justify-center gap-2 text-xs text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
              <span>Loading pages...</span>
            </div>
          )}

          {/* Error State */}
          {isError && (
            <div className="flex h-28 items-center justify-center gap-1.5 text-xs text-red-500 p-2 text-center">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error?.message || "Failed to load pages"}</span>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !isError && displayedPages.length === 0 && (
            <div className="flex h-28 items-center justify-center text-xs text-slate-400">
              No pages available
            </div>
          )}

          {/* Pages List */}
          {!isLoading &&
            !isError &&
            displayedPages.map((page) => {
              const isSelected = selectedPageUrl === page.page_link;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePageSelect(page)
                  }}
                  className={`flex w-full items-center justify-between rounded px-3 py-2 text-left text-sm transition ${
                    isSelected
                      ? "bg-blue-50 font-medium text-blue-600"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="truncate">{page.name}</span>
                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-blue-600" />
                  )}
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );
}

// --- Sub-Component 2: Web Address Form ---
function WebAddressForm({element, onSelectLink }) {
  const params = useSnapshot(queryParamsStore);
  const { selectedelement, listItem } = params?.state || {};
  const [url, setUrl] = useState('https://');
  const [target, setTarget] = useState(element.data.target ? element.data.target : "_blank");

  const handleChange = (newUrl, newTarget) => {
    setUrl(newUrl);
    setTarget(newTarget);
    const data = {
        link:newUrl, 
        redirect_to:"web_address", 
        message:'', 
        target:newTarget,
        variant:'link',
        message:'',
        target:null
    }
    if (onSelectLink) onSelectLink(data);
  };

  useEffect(()=> {
    if(listItem){
      const link = element.data.list.find((item)=> item.id === listItem);
      setUrl(link.link)
    }else{
      setUrl(element.data.link)
    }
  },[element, listItem])

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-500">URL</label>
        <input
          type="url"
          value={url}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onChange={(e) => handleChange(e.target.value, target)}
          placeholder="https://example.com"
          className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        />
      </div>

      <div className="space-y-2 pt-2">
        <label className="text-xs font-semibold text-slate-500">How does it open?</label>
        <div className="space-y-2">
          <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
            <input
              type="radio"
              name="target"
              checked={target === "_blank"}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={() => handleChange(url, "_blank")}
              className="h-4 w-4 text-blue-600 border-slate-300 focus:ring-blue-500"
            />
            New window / tab
          </label>
          <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
            <input
              type="radio"
              name="target"
              checked={target === "_self"}
              onChange={() => handleChange(url, "_self")}
              className="h-4 w-4 text-blue-600 border-slate-300 focus:ring-blue-500"
            />
            Current window
          </label>
        </div>
      </div>
    </div>
  );
}

// --- Sub-Component 3: Email Form ---
function EmailForm({element, onSelectLink }) {
  const params = useSnapshot(queryParamsStore)
  const {sectionid, listItem} = params?.state
  const [email, setEmail] = useState(element.data.email || "");
  const [subject, setSubject] = useState(element.data.message || '');

  const section = useLiveQuery(
          async()=> {
              const sec =  await db.sections.get(sectionid)
              return sec
          }, [sectionid]
    )
    const isContactUs = section?.type === 'ContactUs';

    useEffect(()=> {
    if(listItem){
      const link = element.data.list.find((item)=> item.id === listItem);
      setEmail(link.email)
    }else{
      setEmail(element.data.email)
    }
  },[element, listItem])

  const handleChange = (email, subject) => {
    setEmail(email);
    setSubject(subject);
    const data = {
        link: isContactUs ? email : `mailto:${email}?subject=${encodeURIComponent(subject)}`,
        redirect_to:"email",
        email,
        variant:'link',
        message:subject,
        target:null
    }
    if (onSelectLink) onSelectLink(data);
  };

  

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-500">Email Address</label>
        <input
          type="email"
          value={email}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onChange={(e) => handleChange(e.target.value, subject)}
          placeholder="email@example.com"
          className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-500">Subject Line (Optional)</label>
        <input
          type="text"
          value={subject}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onChange={(e) => handleChange(email, e.target.value)}
          placeholder="Inquiry from website"
          className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        />
      </div>
    </div>
  );
}

// --- Sub-Component 4: Phone Form ---
function PhoneForm({element, onSelectLink }) {
  const [phone, setPhone] = useState(element.data.number || "");

  const handleChange = (val) => {
    setPhone(val);
    const data = {
        link:`tel:${val}`, 
        redirect_to:"phone",
        number:phone, 
        message:'', 
        variant:'link',
        message:'',
        target:null
    }
    if (onSelectLink) onSelectLink(data);
  };

  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-slate-500">Phone Number</label>
      <input
        type="tel"
        value={phone}
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="2547050000"
        className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
      />
    </div>
  );
}

// --- Sub-Component 5: WhatsApp Form ---
function WhatsAppForm({element, onSelectLink }) {
  const [phone, setPhone] = useState(element.data.number || "");
  const [message, setMessage] = useState(element.data.message || "");

  const handleChange = (phone, message) => {
    setPhone(phone);
    setMessage(message);
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    const data = {
        link:`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`,
        redirect_to:'whatsapp',
        number:phone,
        message:message, 
        variant:'link',
        target:null

    }
    if (onSelectLink) onSelectLink(data);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-500">WhatsApp Number (with country code)</label>
        <input
          type="tel"
          value={phone}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onChange={(e) => handleChange(e.target.value, message)}
          placeholder="2547050000"
          className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-500">Pre-filled Message</label>
        <textarea
          rows={3}
          value={message}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onChange={(e) => handleChange(phone, e.target.value)}
          placeholder="Hi! I'd like to ask about..."
          className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 resize-none"
        />
      </div>
    </div>
  );
}

// --- Main Link Selection Panel Component ---
export default function LinkSelector({element }) {
  const [activeTab, setActiveTab] = useState(element.data.redirect_to || 'page');
  const [selectedPayload, setSelectedPayload] = useState(null);
  const [open, handlers]= useDisclosure(false)
  const params = useSnapshot(queryParamsStore)
  const { selectedelement, listItem } = params?.state || {};

  function updateListLink(payload) {
    const currentList = element?.data?.list;
    if (!listItem || !Array.isArray(currentList)) return currentList || [];
    console.log(payload);
    

    return currentList.map((item) =>
      item.id === listItem
        ? {
            ...item,
            link:payload.link,
            redirect_to:payload.redirect_to,
          }
        : item
    );
  }

  const onSave = async()=> {
    const newList = listItem ? updateListLink(selectedPayload) : null;
    const update = listItem ? { list: newList } : selectedPayload;
    const data = await updateElements(element?.id, 'data', update)
    handlers.toggle()
  }

  // Dynamic Options Array as requested
  const options = [
    {
      label: "Page",
      value: "page",
      icon: <FileText className="h-4 w-4" />,
      component: <WixStylePageSelector element={element} onSelectLink={setSelectedPayload} />,
    },
    {
      label: "Web Address",
      value: "web_address",
      icon: <Globe className="h-4 w-4" />,
      component: <WebAddressForm element={element} onSelectLink={setSelectedPayload} />,
    },
    {
      label: "Email",
      value: "email",
      icon: <Mail className="h-4 w-4" />,
      component: <EmailForm element={element} onSelectLink={setSelectedPayload} />,
    },
    {
      label: "Phone Number",
      value: "phone_number",
      icon: <Phone className="h-4 w-4" />,
      component: <PhoneForm element={element} onSelectLink={setSelectedPayload} />,
    },
    {
      label: "Whatsapp",
      value: "whatsapp",
      icon: <IconBrandWhatsapp className="h-4 w-4" />,
      component: <WhatsAppForm element={element} onSelectLink={setSelectedPayload} />,
    },
  ]; 

  const currentOption = options.find((opt) => opt.value === activeTab);

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
        <DialogTrigger asChild>
            <Button
                onClick={(e)=> {
                    e.stopPropagation();
                    handlers.toggle()
                }}
                    className="font-figtree text-sm bg-blue-600"
            >
                <Link className="w-4 h-4" />Edit link
            </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[720px] max-h-[95vh]  w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl font-sans z-50">
    <div className="flex h-[520px]">
      {/* Left Sidebar: Option Selector */}
      <div className="w-56 border-r border-slate-100 bg-slate-50/50 p-3 flex flex-col justify-between">
        <div>
          <h4 className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            What does it link to?
          </h4>
          <nav className="mt-2 space-y-1">
            {options.map((opt) => {
              const isActive = activeTab === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={(e)=> {
                    e.stopPropagation();
                    setActiveTab(opt.value)
                }}
                  //onClick={() => setActiveTab(opt.value)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Header */}
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-semibold text-slate-800">
              {currentOption?.label} Setup
            </h3>
          </div>

          {/* Render Active Component */}
          <div className="py-2">{currentOption?.component}</div>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            onClick={()=>handlers.close()}
            className="rounded-md px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={(e) => {
                e.stopPropagation();
                onSave(selectedPayload)
            }}
            className="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
        </DialogContent>
    </Dialog>
  );
}