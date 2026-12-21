import { Button } from "@/components/ui/button";
import { IconBrowser, IconArrowNarrowRight  } from "@tabler/icons-react";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router";
import useQueryParams from "@/hooks/useSearchParams";

export default function TemplateCard({ template, type }) {
    const {params} = useQueryParams()
    const templateurl = `https://disqav.com/template/${template.name}`
    const picture = `https://assets.disqav.com/templates/${template.picture}`
  return (
    <div className="group cursor-pointer">
      
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-md p-2 border bg-gray-100">
        
        {/* Full Screenshot */}
        <img
          src={picture}
          alt={template.name}
          className="w-full h-105 object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <Link to={templateurl} target="_blank" className="bg-primary font-figtree text-lg  text-white flex items-center gap-2 px-8 py-4 rounded-md font-medium hover:gap-4 transition-all ease-in duration-150">
            <span>Preview</span> <IconArrowNarrowRight />
          </Link>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="grid place-items-center bg-primary rounded-full"><img src="/disqav-white.svg" className="w-10 h-10" /></button>
          <p className="font-semibold font-figtree">{template.name}</p>
          
        </div>
      </div>
      <Separator className="my-2" />
       <Link to={`/create/website?package=${params?.package}&template=${template.id}&period=${params?.period}`} className="cursor-pointer">
            <Button className="w-full" variant="default" size="lg">
                <IconBrowser className="mr-2 h-4 w-4" /> Use This Template
            </Button>
        </Link>
    </div>
  );
}