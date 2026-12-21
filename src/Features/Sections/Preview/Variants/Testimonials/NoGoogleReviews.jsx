
import { Star, ShieldAlert, ArrowRight } from 'lucide-react';
import ConnectGoogleReviews from './ConnectGoogleReviews';

export default function NoGoogleReviewsState() {
  return (
    <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-white rounded-2xl border border-dashed border-gray-200">
      {/* Icon Stack Header */}
      <div className="relative mb-6">
        {/* Google G Icon Background Badge */}
        <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm">
          <svg className="w-8 h-8" viewBox="0 0 24 24">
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
        </div>

        {/* Small Overlay Badge */}
        <div className="absolute -bottom-2 -right-2 bg-amber-500 text-white p-1 rounded-full border-2 border-white shadow-sm">
          <Star className="w-4 h-4 fill-white" />
        </div>
      </div>

      {/* Heading & Subtitle */}
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        No Google Reviews Connected
      </h3>
      <p className="text-sm text-gray-500 max-w-md mb-6 leading-relaxed">
        Connect your Google Business Profile to automatically import and display authentic customer reviews on your website.
      </p>

      {/* Connect Action Button */}
      
        <ConnectGoogleReviews />
      {/* Feature Bullet Points / Trust Markers */}
      <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-500 w-full max-w-md">
        <div className="flex items-center gap-2 justify-center sm:justify-start">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span>Real-time sync from Google Places</span>
        </div>
        <div className="flex items-center gap-2 justify-center sm:justify-start">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span>Filter high-rating reviews only</span>
        </div>
      </div>
    </div>
  );
}