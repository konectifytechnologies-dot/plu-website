import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from './router.jsx';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { queryClient } from './lib/queryClient';
import { TooltipProvider } from './components/ui/tooltip';
import { NuqsAdapter } from 'nuqs/adapters/react-router/v7'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <TooltipProvider >
          <RouterProvider router={router} />
        </TooltipProvider>
      </NuqsAdapter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>,
)
