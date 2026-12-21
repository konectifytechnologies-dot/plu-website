import { useQuery } from "@tanstack/react-query"
import { usePeriodQuery } from "../hooks/usePeriodQuery";
import {  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle, } from "@/components/ui/card";
import { ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useState } from "react";
import {Area, AreaChart, CartesianGrid, XAxis} from "recharts"
import axios from "@/lib/axios";


export default function AnalyticsChart({ url }) {
  const { period } = usePeriodQuery()

    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['WEBSITE_ANALYTICS_CHART', {url, period}], 
        queryFn:async()=> {
          const {data} = await axios.get(`/api/v2/website/analytics/chart/${url}?period=${period}`)
          return data;
        },
    }); 
    

  const chartData = data?.data ?? []

  const [activeChart, setActiveChart] = useState("mobile")

  const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
} 

  const options = [
    {
      label: "Desktop",
      key: "desktop",
      value: data?.desktop ?? 0, 
    },
    {
      label: "Mobile",
      key: "mobile",
      value: data?.mobile ?? 0,
    },
  ]

  if (isLoading || !data) return null

  return (
    <Card className="py-4 sm:py-0">
      <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pb-3 sm:pb-0">
          <CardTitle>Website Traffic</CardTitle>
          <CardDescription>
            Showing total visitors for the selected period
          </CardDescription>
        </div>

        <div className="flex">
          {options.map((option) => (
            <button
              key={option.key}
              data-active={activeChart === option.key}
              className="data-[active=true]:bg-muted/50 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
              onClick={() => setActiveChart(option.key)}
            >
              <span className="text-muted-foreground text-xs">
                {option.label}
              </span>
              <span className="text-lg font-bold sm:text-3xl">
                {option.value.toLocaleString()}
              </span>
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
            <AreaChart data={chartData}>
              <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="mobile"
              type="natural"
              fill="url(#fillMobile)"
              stroke="var(--color-mobile)"
              stackId="a"
            />
            <Area
              dataKey="desktop"
              type="natural"
              fill="url(#fillDesktop)"
              stroke="var(--desktop-color)"
              stackId="a"
            />
            <ChartLegend content={<ChartLegendContent />} />

            </AreaChart>

          {/*<LineChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 12, right: 12 }}
          >
            <CartesianGrid vertical={false} />

            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />

            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="views"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  }}
                />
              }
            />

            <Line
              dataKey={activeChart}
              type="monotone"
              stroke='#000040'
              strokeWidth={2}
              dot={false}
            />
          </LineChart>*/}
        </ChartContainer>
      </CardContent>
    </Card>
  )
}