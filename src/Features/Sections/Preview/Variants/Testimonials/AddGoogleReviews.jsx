import React, { useState } from 'react';
import { X, Globe, Check, Plus } from 'lucide-react';
import GoogleReviewsTab from './GoogleReviews';
import WebsiteReviewsTab from './WebsiteReviews';
import { useDisclosure } from '@mantine/hooks';
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from '@/lib/utils';
import axios from '@/lib/axios';

// Mock Data
const GOOGLE_REVIEWS = [
  {
    id: 'g-1',
    source: 'google',
    authorName: 'Sarah Jenkins',
    authorPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    rating: 5,
    relativeTime: '2 days ago',
    text: 'Absolutely incredible service! Highly recommend to anyone.',
  },
  {
    id: 'g-2',
    source: 'google',
    authorName: 'David Chen',
    authorPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    rating: 4,
    relativeTime: 'a week ago',
    text: 'Great experience from start to finish. Fast response times.',
  },
];

const WEBSITE_REVIEWS = [
  {
    id: 'w-1',
    source: 'website',
    authorName: 'Alex Morgan',
    authorPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    rating: 5,
    relativeTime: 'Yesterday',
    text: 'Submitted directly on the site. Checkout was seamless!',
    verifiedBuyer: true,
  },
  {
    id: 'w-2',
    source: 'website',
    authorName: 'Sophia Lee',
    authorPhoto: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    rating: 5,
    relativeTime: '3 days ago',
    text: 'Fast shipping and beautiful packaging! Will definitely buy again.',
    verifiedBuyer: true,
  },
];

export default function ReviewsDialog({ section }) {
  const [open, handlers] = useDisclosure(false);
  const [activeTab, setActiveTab] = useState('google');
  const [selectedIds, setSelectedIds] = useState(section.ids || []); // Shared Selection Array
  const [minRating, setMinRating] = useState(0);

 

  const allReviews = [...GOOGLE_REVIEWS, ...WEBSITE_REVIEWS];

  // Toggle Single Selection
  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Toggle Select All for specific tab subset
  const handleToggleSelectAll = (tabReviews) => {
    const tabIds = tabReviews.map((r) => r.id);
    const isAllSelected = tabIds.length > 0 && tabIds.every((id) => selectedIds.includes(id));

    if (isAllSelected) {
      setSelectedIds((prev) => prev.filter((id) => !tabIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...tabIds])));
    }
  };

  // Save Combined Array
  const handleSave = async() => {
    //const selectedReviews = allReviews.filter((r) => selectedIds.includes(r.id));
    console.log(selectedIds)
  };

  return (
    <>
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
        <DialogTrigger asChild>
            <Button className="bg-blue-600 font-figtree"><Plus />Add Testimonials</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[720px]">
            <DialogHeader>
                <DialogTitle className="bg-gray-50">
                   <div className='p-4'>
                      <h2 className="text-xl font-bold text-primary font-figtree">Manage Reviews</h2>
                      <p className="text-sm font-figtree  text-gray-500">Select reviews to display on your site.</p>
                   </div>
                </DialogTitle>
                <DialogDescription>
                    <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                            <button
                                onClick={() => setActiveTab('google')}
                                className={cn('flex font-figtree items-center border-transparent text-gray-500 hover:text-gray-800 gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all', 
                                    activeTab === 'google' && 'border-blue-600 text-blue-600'
                                )}
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24">
                                    <path
                                    fill="#4285F4"
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                    fill="#34A853"
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                    fill="#FBBC05"
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                                    />
                                    <path
                                    fill="#EA4335"
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                                    />
                                </svg>
                                <span>Google Reviews</span>
                                
                            </button>
                            <button
                                onClick={() => setActiveTab('website')}
                                className={cn('flex font-figtree items-center border-transparent text-gray-500 hover:text-gray-800 gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all', 
                                    activeTab === 'website' && 'border-blue-600 text-blue-600'
                                )}
                            >
                                <Globe className="w-4 h-4 text-emerald-600" />
                                <span>Website Reviews</span>
                            </button>
                        </div>
                    </div>
                </DialogDescription>
            </DialogHeader>
            <div className="max-h-[50vh] overflow-y-auto px-4">
                {activeTab === 'google' ? (
                    <GoogleReviewsTab
                    onClose={()=>handlers.close()}
                    selectedIds={selectedIds}
                    onToggleSelect={handleToggleSelect}
                    onToggleSelectAll={handleToggleSelectAll}
                    minRating={minRating}
                    />
                ) : (
                    <WebsiteReviewsTab
                    onClose={()=>handlers.close()}
                    selectedIds={selectedIds}
                    onToggleSelect={handleToggleSelect}
                    onToggleSelectAll={handleToggleSelectAll}
                    minRating={minRating}
                    />
                )}
            </div>

        </DialogContent>
    </Dialog>
    </>
  );
}