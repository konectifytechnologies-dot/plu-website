import { Link } from "react-router"
import { cn } from "@/lib/utils"
import { Check, Info, X } from 'lucide-react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import useQueryParams from "@/hooks/useSearchParams"

export default function PricingCard({card}){
  const {params, updateParams} = useQueryParams()
  const period = params?.period ? parseInt(params?.period) : 1;
  const label = params?.label ?? 'Month'

    return(
        <>
            <Card 
              className={cn(
                "relative flex flex-col h-full transition-all duration-300 border-border/50")}
              style={{backdropFilter: "blur(10px)"}}
            >
              {/* Badge */}
            
             

              <CardHeader className="pb-8 pt-12">
                <div className="text-base font-figtree  font-medium text-muted-foreground uppercase tracking-[0.2em] mb-4">
                  {card.name}
                </div>
                <CardTitle className="mb-6">
                  
                    <div className="flex items-baseline">
                      <span className="text-5xl font-bebas font-light text-foreground">
                        <strong>Ksh</strong> 
                        {period === 12 ? <>{card.annual_price}</> : <>{card.price * period}</>}
                      </span>
                      <small className="px-0.5">/</small>
                        <span className="text-lg font-light text-muted-foreground ml-2">
                          {label}
                        </span>
                    
                    </div>
                  
                </CardTitle>
                <CardDescription className="text-base font-light leading-relaxed ">
                  <div>
                    <p className="font-figtree text-primary text-lg">{card.description}</p>
                    <br />
                    <Button type="button" size="lg" className="w-full py-6 text-lg uppercase font-figtree" asChild>
                        <Link to={`/templates?package=${card.id}&period=${period}`} >Start Your Free Trial</Link>
                    </Button>
                  </div>
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 px-8">
                   
                <div className="mb-8">
                    
                  <h4 className="text-sm font-figtree font-medium text-primary uppercase tracking-[0.2em] mb-6">
                    PLAN HIGHLIGHTS
                  </h4>
                  <div className="space-y-4">
                    {card.features.map((feature, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-3"
                      >
                        <Check className="h-4 w-4 text-primary dark:text-green-400 shrink-0 mt-0.5" /> 
                        <span className="text-slate-700 text-base font-light font-figtree flex items-center gap-2 leading-relaxed">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
        </> 
    )
}