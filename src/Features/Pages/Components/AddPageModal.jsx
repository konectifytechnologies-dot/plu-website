import { useState } from "react";
import { FolderPlus, FileText, Layers, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useDisclosure } from "@mantine/hooks";
import Pagedropdown from "@/components/Form/Pagedropdown";
import { TagInput } from "@/components/reusable/taginput";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";
import Notiflix from "notiflix";
import axios from "@/lib/axios";
import { useQueryClient } from "@tanstack/react-query";
import Submitbtn from "@/components/reusable/submitbtn";

export default function AddPageDialog() {
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state;
    const queryClient = useQueryClient()
  const [open, handlers] = useDisclosure(false);
  const [pageType, setPageType] = useState("main_page"); // 'main_page' | 'sub_page'
  const [pageName, setPageName] = useState("");
  const [hasDropdown, setHasDropdown] = useState(false);
  const [page, setPage] = useState({name:'', id:''})
  const [subpages, setSubPages] = useState([]);
  const [loading, setLoading] = useState(false)


   const selectPage = (pg)=> {
        setPage({name:pg.slug, id:pg.id})
    }

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (!pageName.trim()) return;
    setLoading(true);
    const sentParams = {
        title:pageName,
        type:pageType,
        main_page:pageType === 'sub_page' ? page.id : '',
        has_dropdown:pageType === 'main_page' ? hasDropdown : false,
        for:'website',
        sub_pages:subpages.toString()
    }
    const url = `/api/v2/page/create/${siteid}`;
    const {data} = await axios.post(url, sentParams);
    console.log(data);
    if(data.code === 3){ 
        setLoading(false)
        Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
    }else{
        Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
        setPageName("");
        setHasDropdown(false);
        setPageType("main_page");
        setPage({name:'', id:''})
        queryClient.invalidateQueries(['WEBSITE_PAGES', { type: 'main_page', belongs_to: 'null', id:siteid }]);
        setLoading(false)
    }

    console.log(sentParams);

    // Reset Form and Close Dialog
    /*setPageName("");
    setHasDropdown(false);
    setPageType("main_page");
    setPage({name:'', id:''})*/
    
  };

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
      {/* Dialog Trigger Button */}
      <DialogTrigger asChild>
        <Button className="gap-2 w-full">
          <Plus className="h-4 w-4" />
          <span>Add Page</span>
        </Button>
      </DialogTrigger>

      {/* Dialog Modal Content */}
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Page</DialogTitle>
          <DialogDescription>
            Choose a page type and configure your navigation structure.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-2">
          {/* Page Name Input */}
          

          {/* Page Type Selection using shadcn RadioGroup */}
          <div className="space-y-2">
            <Label>Page Type</Label>
            <RadioGroup
              value={pageType}
              onValueChange={setPageType}
              className="grid grid-cols-2 gap-3"
            >
              {/* Option 1: Main Page */}
              <div
                className={`flex items-center space-x-2 rounded-lg border p-3 cursor-pointer transition ${
                  pageType === "main_page"
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "border-border hover:bg-accent"
                }`}
                //onClick={() => setPageType("main_page")}
              >
                <RadioGroupItem value="main_page" id="main_page" />
                <Label htmlFor="main_page" className="flex items-center gap-2 cursor-pointer font-medium">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span>Main Page</span>
                </Label>
              </div>

                
              <div
                className={`flex items-center space-x-2 rounded-lg border p-3 cursor-pointer transition ${
                  pageType === "sub_page"
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "border-border hover:bg-accent"
                }`}
                //onClick={() => setPageType("sub_page")}
              >
                <RadioGroupItem value="sub_page" id="sub_page" />
                <Label htmlFor="sub_page" className="flex items-center gap-2 cursor-pointer font-medium">
                  <Layers className="h-4 w-4 text-muted-foreground" />
                  <span>Subpage</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2 py-4">
                <Label htmlFor="page-name">Page Name</Label>
                <Input
                    id="page-name"
                    placeholder="e.g. Portfolio, Services, Team"
                    value={pageName}
                    onChange={(e) => setPageName(e.target.value)}
                    required
                />
           </div>

          {/* Conditional Options */}
          {pageType === "main_page" ? (
            /* Switch for Subpage Dropdown */
            <div className="flex items-center justify-between rounded-lg border p-3.5 bg-muted/40">
              <div className="flex items-center gap-2.5">
                <FolderPlus className="h-4 w-4 text-muted-foreground" />
                <div className="space-y-0.5">
                  <Label htmlFor="dropdown-switch" className="text-sm font-semibold cursor-pointer">
                    Add Dropdown of Subpages
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Allows nesting child pages under this page.
                  </p>
                </div>
              </div>
              <Switch
                id="dropdown-switch"
                checked={hasDropdown}
                onCheckedChange={setHasDropdown}
              />
            </div>
          ) : (
            /* Subpage Parent Selection Dropdown */
            <div className="space-y-2">
                <Label>
                    <strong>Select Page</strong>
                    <p className="pb-2">Select a main page to add this page to</p>
                </Label>
                <Pagedropdown page={page.name} setPage={(pg)=>selectPage(pg)} />
            </div>
          )}
          {hasDropdown && pageType=== 'main_page' && (
            <div className="py-2">
                <Label className="py-1 flex flex-col gap-0.5 items-start">
                    <strong>Add Pages</strong>
                    <p className="pb-2">Add a list of sub-pages to appear in the dropdown, serparated by commas e.g our team, about us</p>
                </Label>
                                                  
                <TagInput 
                    tags={subpages} 
                    setTags={(newTags)=> {
                        setSubPages(newTags)
                    }} 
                    className='w-full py-2'
                    placeholder="e.g About us, Our team, etc"
                    label="Sub-pages" 
                /> 
            </div>
            )} 

          {/* Footer Actions */}
          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handlers.close()}
            >
              Cancel
            </Button>
            <Submitbtn text="Save Page" type="submit" loading={loading} />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}