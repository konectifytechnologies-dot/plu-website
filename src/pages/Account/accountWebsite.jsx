import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Info,
  MoreHorizontal,
  ArrowUpDown,
  Settings,
  ShieldCheck,
  TrendingUp,
  Globe,
  ExternalLink,
  Plus,
  Calendar,
} from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { useSearchParams } from 'react-router';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import EmptyWebsites from '@/components/auth/EmptyWebsite';


export default function WebsitesTable() {
  const [params] = useSearchParams();
  const id = params.get('account');
  const { data: sites, isLoading, error } = useQuery({
      queryKey: ["USER_WEBSITES", { id }],
      queryFn: async () => {
          const { data } = await axios.get(`/api/v2/user/websites/${id}`)
          return data;
      },
  });
  const isLong = sites?.length >= 1;
  console.log(isLong)
  return (
    <div className="w-full bg-background min-h-screen text-foreground p-6">
      
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 gap-4 border-b border-border">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight font-figtree">Websites</h1>
          <p className="text-sm text-muted-foreground mt-0.5 font-figtree">
            Manage your domains, security insights, and real-time visitor analytics.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg shadow-sm hover:bg-primary/90 transition-colors">
          <Link to="/create" className='flex items-center gap-2'>
            <Plus className="-ms-1 opacity-60" size={16} aria-hidden="true" />
            <span>New Website</span>
          </Link>
        </button>
      </div>

      {/* Main Table Container */}
      <div className="mt-6  rounded-xl bg-card overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          {sites && !isLong && (
            <EmptyWebsites />
          )}
          {sites && isLong && <table className="w-full text-left text-sm border-collapse">
            
            {/* Table Header */}
            <thead>
              <tr className="border-b border-border bg-muted/40 text-muted-foreground text-xs font-medium">
                
                {/* Domain Column */}
                <th className="py-3 px-4 font-semibold text-foreground">
                  <div className="flex items-center gap-1.5 cursor-pointer hover:text-foreground">
                    Domain
                    <ArrowUpDown className="h-3 w-3 text-muted-foreground" />
                  </div>
                </th>

                {/* Status Column */}
                <th className="py-3 px-4">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-foreground">
                    Status
                    <Info className="h-3.5 w-3.5 text-muted-foreground ml-0.5" />
                  </div>
                </th>

                {/* Security Insights Column */}
                <th className="py-3 px-4">
                  <div className="flex items-center gap-1">
                    Next Billing Date
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground ml-0.5" />
                  </div>
                </th>

            

                {/* Plan Column */}
                <th className="py-3 px-4">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-foreground">
                    Plan
                    <ArrowUpDown className="h-3 w-3 text-muted-foreground ml-1" />
                  </div>
                </th>

                {/* Actions / Options Header */}
                <th className="py-3 px-4 text-right">
                  <button className="p-1 rounded text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
                    <Settings className="h-4 w-4" />
                  </button>
                </th>

              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {sites.map((site) => (
                <tr
                  key={site.id}
                  className="hover:bg-muted/20 transition-colors group"
                >
                  
                  {/* Domain Name */}
                  <td className="py-3 px-4">
                    <Link 
                        to={`/editor?siteid=${site.id}&page=${site.pages[0].id}&name=${site.name}&pagename=${site.pages[0].name}&editor=true&mediaquery=desktop`} 
                        className="flex items-center gap-2"
                      >
                        
                        <Globe />
                        {site.weburl}
                      </Link> 
                  </td>

                  {/* Status Indicator */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    {site.status === 'active' ? (
                      <span className="inline-flex  font-figtreeitems-center gap-1.5 text-xs text-foreground font-medium">
                        <CheckCircle2 className="h-3.5 w-3.5 text-foreground" />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex font-figtree  items-center gap-1.5 text-xs text-amber-600 font-medium">
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                        {site.status}
                      </span>
                    )}
                  </td>

                  
                  <td className="py-3 px-4  font-figtree text-xs font-medium text-foreground">
                    {site.billing_date}
                  </td>

                  {/* Plan */}
                  <td className="py-3 px-4 font-figtree  text-xs font-medium text-foreground">
                    {site.package ? site.package.name : 'DISQAV Basic'}
                  </td>

                  {/* More Options */}
                  <td className="py-3 px-4 text-right">
                    <button className="p-2 bg-blue-600 text-white rounded-md hover:bg-muted hover:text-foreground transition-colors">
                      <Link 
                        to={`/editor?siteid=${site.id}&page=${site.pages[0].id}&name=${site.name}&pagename=${site.pages[0].name}&editor=true&mediaquery=desktop`} 
                        className="flex items-center gap-2"
                      >
                        Edit Website 
                        <Globe />
                      </Link> 
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>}
        </div>
      </div>
    </div>
  );
}