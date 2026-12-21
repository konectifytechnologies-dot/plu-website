import { Star, CheckCircle2, Check, Circle } from 'lucide-react';
import { useSnapshot } from 'valtio';
import { queryParamsStore } from '@/stores/queryParamsStore';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import ReviewsSkeleton from './ReviewsLoader';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { updateSectionData } from '@/db/dbPost';
import { Spinner } from '@/components/ui/spinner';
import Notiflix from 'notiflix';
import ConnectGoogleReviews from './ConnectGoogleReviews';
import NoGoogleReviewsState from './NoGoogleReviews';
import EmptyGoogleReviewsState from './EmptyGoogleReviews';

export default function GoogleReviewsTab({
  onClose,
  selectedIds = [],
  onToggleSelect,
  onToggleSelectAll,
  minRating = 0,
}) {
  // Filter by rating
  const params = useSnapshot(queryParamsStore)
  const {siteid, sectionid} = params?.state;
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)

  const { data, isPending, isLoading, isError, error } = useQuery({
      queryKey: ['GOOGLE_REVIEWS', { id: siteid }],
      queryFn: async () => {
          const { data } = await axios.get(`/api/v2/website/google-reviews/${siteid}`)
          return data;
      },
  });
  const isNotConnected = data?.error;
  const reviews = data && data.reviews;
  const filteredReviews = reviews ? reviews.filter((r) => r.rating >= minRating) : [];
  console.log(data);

  // Selection states
  const isAllSelected =
    filteredReviews.length > 0 &&
    filteredReviews.every((r) => selectedIds.includes(r.id));

  // Render Star Rating Helper
  const renderStars = (rating) => (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating
              ? 'text-amber-400 fill-amber-400'
              : 'text-gray-200 fill-gray-200'
          }`}
        />
      ))}
    </div>
  );

  const handleSave = async()=> {
    setLoading(true)
    const selectedReviews = reviews && reviews.filter((r) => selectedIds.includes(r.id));
    const url = `/api/v2/google/reviews/${siteid}`
    const params = {
      sectionid: sectionid,
      reviews:selectedReviews
    }
    const {data} = await axios.post(url, params)
    console.log(data);
    if (data.code === 3) {
      setLoading(false);
      Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
    } else {
      const updatedData = { ids: data.data.ids }
      await updateSectionData(sectionid, updatedData)
      Notiflix.Notify.success(`${data.message}`, { position: 'center-top' });
      queryClient.invalidateQueries(['SECTION_REVIEWS', { id: sectionid }])
      setLoading(false)
      onClose()
    }

  }

  return (
    <div className="flex flex-col h-full">
      {/* Sub-toolbar */}
      <div className="px-6 py-2.5 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between text-xs sm:text-sm">
        <button
          onClick={() => onToggleSelectAll(filteredReviews)}
          className="flex items-center gap-2 font-medium text-gray-700 hover:text-gray-900 transition-colors"
        >
          {isAllSelected ? (
            <CheckCircle2 className="w-5 h-5 text-blue-600 fill-blue-50" />
          ) : (
            <Circle className="w-5 h-5 text-gray-400" />
          )}
          <span>Select All Google Reviews ({filteredReviews.length})</span>
        </button>

        <div className="flex items-center gap-1.5 text-gray-500 font-medium text-xs">
          {/* Google G Logo SVG */}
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
          <span>Synced from Google Places</span>
        </div>
      </div>

      {isLoading && <ReviewsSkeleton />}
      {!data && !isLoading && (<NoGoogleReviewsState />)}
      {data && <div className="p-6 overflow-y-auto space-y-3 flex-1">
        
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <EmptyGoogleReviewsState 
              businessName={data.name}
              googlePlaceUrl={data.google_maps_url}
            />
          </div>
        ) : (
          filteredReviews.map((review) => {
            const isSelected = selectedIds.includes(review.id);
            return (
              <div
                key={review.id}
                onClick={() => onToggleSelect(review.id)}
                className={cn('relative border-gray-200 hover:border-gray-300 bg-white p-4 rounded-xl border transition-all cursor-pointer flex gap-4 items-start', 
                  isSelected && 'border-blue-500 bg-blue-50/30 shadow-sm'
                )}
              >
                {/* Custom Checkbox */}
                <div className="mt-1">
                  {isSelected ? (
                    <CheckCircle2 className="w-5 h-5 text-blue-600 fill-blue-50 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300 shrink-0" />
                  )}
                </div>

                {/* Review Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={review.profile_photo}
                        alt={review.author_name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm leading-tight">
                          {review.author_name}
                        </h4>
                        <span className="text-xs text-gray-400">
                          {review.relative_time}
                        </span>
                      </div>
                    </div>
                    {renderStars(review.rating)}
                  </div>

                  <p className="text-sm text-gray-600 mt-2 line-clamp-3 leading-relaxed">
                    "{review.text}"
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>}
      {filteredReviews.length >= 1 && <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
        <button onClick={handleSave} className="px-4 w-full justify-center py-2 text-sm font-medium text-white bg-blue-600 rounded-lg flex items-center gap-2">
          {loading ? <><Spinner />Loading...</> : <><Check className="w-4 h-4" /> Add Google Reviews</>}
        </button>
      </div>}
     
    </div>
  );
}