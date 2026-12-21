import { Link } from "react-router";
import { Button } from "../ui/button";
import { ExternalLink, MoveRight   } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "../ui/separator";

export default function WebsiteCard({id, url, status, subscription_period, version, logo, name, pages}){
  const page = pages[0];
  const isActive = status === 'active';




    return(
        <div className="py-4"> 
            <div className="block py-2 border border-input bg-white-light px-2">
              {/*<img src="https://disqav.s3.eu-west-1.amazonaws.com/disqav/template.png" className="blur-xs" />*/}
              <h3 className={cn("font-text text-lg", !isActive && 'text-muted-foreground')}>{name}</h3>
              <p className="text-muted-foreground font-normal whitespace-break-spaces">
                {url}
              </p>
            </div> 
        <Separator className="my-2" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <Button  asChild>
              <Link to={`/editor?siteid=${id}&page=${page.id}&name=${name}&pagename=${page.name}&editor=true&mediaquery=desktop`} className="flex items-center gap-2">Edit Website <MoveRight  /></Link> 
            </Button>
            <Button type="button" variant="outline" asChild>
              <a href={url ? url : '#'} target="_blank" ><ExternalLink  />Go To website</a>
            </Button>
          </div>
        </div> 
    )
}