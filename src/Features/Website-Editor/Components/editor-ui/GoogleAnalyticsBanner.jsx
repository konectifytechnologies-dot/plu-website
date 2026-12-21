import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  BarChart3,
  CheckCircle2,
  Settings2,
  Plus,
  Trash2,
  Loader2,
  ExternalLink,
  Activity,
  AlertCircle,
  Copy,
  Check
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { GoogleAnalyticsDialog } from "./AddGoogleAnalyticsCode";





export function GoogleAnalyticsBanner({google}) {
  const [copied, setCopied] = React.useState(false);


  return (
    <Card className="w-full border-slate-200 shadow-sm overflow-hidden bg-white">
      {/* Top Bar Banner Header */}
      <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100">
        <div className="flex items-start sm:items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-700 rounded-2xl border border-amber-200/80 shrink-0">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-bold text-slate-900 font-figtree">Google Analytics 4</h3>
              {google ? (
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 gap-1 text-[11px] font-semibold">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Connected
                </Badge>
              ) : (
                <Badge variant="outline" className="bg-slate-100 text-slate-500 border-slate-200 text-[11px]">
                  Not Connected
                </Badge>
              )}
            </div>
            <p className="text-xs text-slate-500 font-figtree mt-0.5">
              Track store visitors, checkout conversion rates, and traffic sources in real-time.
            </p>
          </div>
        </div>

        {/* Action Button Header */}
        <GoogleAnalyticsDialog initialConfig={google} />
      </div>

      {/* Body Area */}
      <div className="p-6 bg-slate-50/50">
        {google ? (
          /* ================= CONNECTED DETAILS STATE ================= */
          <div className="bg-white p-5 rounded-xl border border-slate-200/80 space-y-4 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Measurement ID Display */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold font-figtree uppercase tracking-wider text-slate-400 block">
                  Active Measurement Tag (G-TAG)
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-figtree text-sm font-bold text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200/90 flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                    {google?.embed_code}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-slate-700"
                    title="Copy G-Tag"
                    //onClick={() => handleCopyTag(gaData.measurementId!)}
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ================= EMPTY STATE ================= */
          <div className="text-center py-8 px-4 border-2 border-dashed border-slate-200 rounded-xl bg-white/60">
            <div className="mx-auto w-10 h-10 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-3">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-semibold text-slate-800">
              No Google Analytics script connected
            </h4>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto leading-relaxed">
              Connect your Google Tag script to start tracking sales conversions, customer locations, and online store pageviews.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}

