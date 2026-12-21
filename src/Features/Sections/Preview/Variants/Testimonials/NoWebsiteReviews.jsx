import { useState } from 'react';
import { Globe, Copy, Check, ExternalLink, MessageSquare, Sparkles } from 'lucide-react';

export default function EmptyWebsiteReviewsState({ weburl }) {
  const [copied, setCopied] = useState(false);

  // Fallback if weburl isn't passed or doesn't have a protocol
  const formattedWebUrl = weburl? weburl.startsWith('http')? weburl: `https://${weburl}` : 'https://yourwebsite.com';

  const reviewPageUrl = `${formattedWebUrl.replace(/\/$/, '')}/reviews`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reviewPageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-white rounded-2xl border border-dashed border-gray-200">
      {/* Icon Badge Header */}
      <div className="relative mb-6">
        <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center shadow-sm">
          <Globe className="w-8 h-8 text-emerald-600" />
        </div>
        <div className="absolute -bottom-1 -right-1 bg-amber-400 text-white p-1 rounded-full border-2 border-white shadow-xs">
          <MessageSquare className="w-3.5 h-3.5 fill-white" />
        </div>
      </div>

      {/* Heading & Subtitle */}
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        No Website Reviews Yet
      </h3>
      <p className="text-sm text-gray-500 max-w-md mb-6 leading-relaxed">
        You don't have any native website testimonials recorded yet. Share your review page link with recent customers to start collecting feedback!
      </p>

      {/* Copy-Paste URL Box */}
      <div className="w-full max-w-md bg-gray-50 border border-gray-200 rounded-xl p-3 mb-6">
        <label className="block text-xs font-semibold text-gray-500 text-left mb-1.5 uppercase tracking-wider">
          Your Review Page URL
        </label>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1.5 pl-3">
          <input
            type="text"
            readOnly
            value={reviewPageUrl}
            className="w-full text-xs sm:text-sm font-mono text-gray-700 bg-transparent focus:outline-none truncate"
          />
          <button
            onClick={handleCopy}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 shrink-0 ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-gray-900 hover:bg-gray-800 text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={reviewPageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5"
        >
          <span>Preview Review Page</span>
          <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
        </a>
      </div>

      {/* Tip Banner */}
      <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-500">
        <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>Reviews submitted on this page will automatically appear in your queue.</span>
      </div>
    </div>
  );
}