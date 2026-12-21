import { Star, Check, CheckCircle2, Circle, ShieldCheck, Globe } from 'lucide-react';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { useSnapshot } from 'valtio';
import { queryParamsStore } from '@/stores/queryParamsStore';
import ReviewsSkeleton from './ReviewsLoader';
import { useQueryClient } from '@tanstack/react-query';
import { updateSectionData } from '@/db/dbPost';
import { Spinner } from '@/components/ui/spinner';
import Notiflix from 'notiflix';
import { useState } from 'react';
import EmptyWebsiteReviewsState from './NoWebsiteReviews';



export default function WebsiteReviewsTab({
  onClose,
  selectedIds = [],
  onToggleSelect,
  onToggleSelectAll,
  minRating = 0,
}) {
  const params = useSnapshot(queryParamsStore)
  const {siteid, sectionid} = params?.state;
  const [loading, setLoading] = useState()
  const queryClient = useQueryClient()
   const { data, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['WEBSITE_REVIEWS', { id: siteid }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/testimonials/${siteid}`)
            return data;
        },
    });
  const reviews = data && data.reviews;
  const filteredReviews = reviews ? reviews.filter((r) => r.rating >= minRating) : [];

  // Selection states
  const isAllSelected =
    filteredReviews?.length > 0 &&
    filteredReviews?.every((r) => selectedIds.includes(r.id));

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
     try {
            setLoading(true);
            const url = `/api/v2/section/ids/${sectionid}`
            const params = { ids: selectedIds.join(',') }
            const { data } = await axios.patch(url, params)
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
                onclose()
            }

        } catch (error) {
            console.log(error.message)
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
          <span>Select All Website Reviews ({filteredReviews?.length})</span>
        </button>

        <div className="flex items-center gap-1.5 text-gray-500 font-medium text-xs">
          <Globe className="w-4 h-4 text-emerald-600" />
          <span>On-Site Testimonials</span>
        </div>
      </div>
        
      {isLoading && <ReviewsSkeleton />}
      {reviews && <div className="p-6 overflow-y-auto space-y-3 flex-1">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <EmptyWebsiteReviewsState weburl={data.weburl} />
          </div>
        ) : (
          filteredReviews.map((review) => {
            const isSelected = selectedIds.includes(review.id);
            return (
              <div
                key={review.id}
                onClick={() => onToggleSelect(review.id)}
                className={`relative p-4 rounded-xl border transition-all cursor-pointer flex gap-4 items-start ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50/30 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
     
                <div className="mt-1">
                  {isSelected ? (
                    <CheckCircle2 className="w-5 h-5 text-blue-600 fill-blue-50 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300 shrink-0" />
                  )}
                </div>

             
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={review.picture}
                        alt={review.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-semibold text-gray-900 text-sm leading-tight">
                            {review.name}
                          </h4>

                          
                        </div>
                        <span className="text-xs text-gray-400">
                          {review.created_at}
                        </span>
                      </div>
                    </div>
                    {renderStars(review.rating)}
                  </div>

                  <p className="text-sm text-gray-600 mt-2 line-clamp-3 leading-relaxed">
                    "{review.review}"
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>}
      {filteredReviews.length >= 1 && <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
        <button onClick={handleSave} className="px-4 w-full justify-center py-2 text-sm font-medium text-white bg-blue-600 rounded-lg flex items-center gap-2">
          {loading ? <><Spinner />Loading...</> : <><Check className="w-4 h-4" /> Add Reviews</>}
        </button>
      </div>}
    </div>
  );
}