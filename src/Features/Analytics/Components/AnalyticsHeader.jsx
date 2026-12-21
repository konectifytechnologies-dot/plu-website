import { useQuery } from "@tanstack/react-query"
import {  Card,CardContent,CardDescription,CardTitle, } from "@/components/ui/card";
import {  IconPointFilled } from '@tabler/icons-react';
import { Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue, } from "@/components/ui/select";
import { usePeriodQuery } from "../hooks/usePeriodQuery";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import axios from "@/lib/axios";

export default function AnalyticsHeader({url}){
    const { period, setPeriod } = usePeriodQuery()
    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['WEBSITE_ANALYTICS', {url, period}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/website/analytics/${url}?period=${period}`)
            return data;
        },
    }); 
    const stats = [ 
        {
            title: 'Unique Visitors', 
            label: 'Visitors',
            current_value:data?.unique_visitors.value,
            previous:data?.unique_visitors.previous,
            trend:data?.unique_visitors.trend,
            percentage: `${data?.unique_visitors.change_percentage}%`,
            description: `The number of unique visitors to your website over the last ${period} days from ${data?.from} - ${data?.to}`
        },
        {
            title:'Total Pageviews', 
            current_value:data?.pageviews.value,
            previous:data?.pageviews.previous,
            trend:data?.pageviews.trend,
            label:'Page Views',
            percentage: `${data?.pageviews.change_percentage}%`,
            description: `The Total number of pageviews  of your website over the last ${period} days from ${data?.from} - ${data?.to}`
        },
        {
            title:'Views Per Visit', 
            current_value:data?.views_per_visit.value,
            previous:data?.views_per_visit.previous,
            trend:data?.views_per_visit.trend,
            label: 'Pages Viewed Per Visit',
            percentage: `${data?.views_per_visit.change_percentage}%`,
            description: `The Average number of pages website visitors viewed  on your website over the last ${period} days from ${data?.from} - ${data?.to}`
        },
        //{title:'Bounce Rate', value:data?.bounce_rate + '%'},
        {
            title:'Visit Duration', 
            label: 'Average Visit Duration',
            current_value:data?.average_visit_duration.value,
            previous:data?.average_visit_duration.previous,
            trend:data?.average_visit_duration.trend,
            percentage: `${data?.average_visit_duration.change_percentage}%`,
            description:`The Average amount of time users spent on your website  over the last ${period} days from ${data?.from} - ${data?.to}`
        }
    ]

    return(
        <>
            <div className="py-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <h2 className="font-medium flex items-center gap-1 text-sm font-text">{url} <span>Analytics</span></h2>
                            <h6 className="font-text text-sm font-medium flex items-center gap-1"><IconPointFilled className="text-green-500" size={28} /> <span>{data?.realtime_visitors} Current Visitors</span></h6>
                        </div>
                        <div>
                            <DateSort period={period} setPeriod={setPeriod} />
                        </div>
                    </div>

            {data && <div className="flex items-center justify-center py-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {stats.map((item)=> {
                        return(
                        <Card
                            key={item.label}
                            className="shadow-sm py-0"
                        >
                            <CardContent className="p-4 sm:p-6">
                                <CardTitle className="font-normal font-text text-xl py-2">{item.title}</CardTitle>
                                <CardDescription>{item.description}</CardDescription>
                                <Separator className="my-3" />
                                <div className="mt-1 flex items-baseline gap-2 flex-col lg:flex">
                                    <div className="flex items-baseline text-xl font-semibold text-primary">
                                        <h2 className="text-3xl">{item.current_value}</h2>
                                        <span className="ml-2 text-sm font-medium text-muted-foreground">from {item.previous}</span>
                                    </div>
                                    <Badge
                                        variant="outline"
                                        className={cn(
                                            "inline-flex items-center px-1.5 ps-2.5 py-0.5 text-xs font-medium md:mt-2 lg:mt-0",
                                            item.trend === "up"
                                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                            : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                                        )}
                                        >
                                        {item.trend === "up" ? (
                                            <TrendingUp className="mr-0.5 -ml-1 h-5 w-5 shrink-0 self-center text-green-500" />
                                        ) : (
                                            <TrendingDown className="mr-0.5 -ml-1 h-5 w-5 shrink-0 self-center text-red-500" />
                                        )}

                                        <span className="sr-only">
                                            {" "}
                                            {item.trend === "up" ? "Increased" : "Decreased"} by{" "}
                                        </span>
                                        {item.percentage}
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>
                        )
                    })}
                </div>
            </div>}
        </>
    )
}

const DateSort = ({period, setPeriod})=> {
    const options = [
        {label:'Today', value:'today'},
        {label:'Yesterday', value:'yesterday'},
        {label:'7 Days', value:'7d'},
        {label: '30 Days', value:'30d'},
        {label:'90 Days', value:'90d'},
        {label:'This Week', value:'this_week'},
        {label:'Last Week', value:'last_week'},
        {label:'This Month', value:'this_month'},
        {label:'Last Month', value:'last_month'},
    ]

    return(
        <>
        <Select value={period} onValueChange={(value)=>setPeriod(value)}>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a fruit" value={period} />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {options.map((option, index)=> (
                        <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
        </>
    )
}