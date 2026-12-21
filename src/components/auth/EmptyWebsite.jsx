import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom"; // or 'next/link' depending on your router
import { Plus, ArrowRight, Sparkles } from "lucide-react";
import { getLoggedInUser } from "@/lib/auth";

export default function EmptyWebsites() {
  const { data: user, isLoading } = useQuery({
    queryKey: ["LOGGED_IN_USER"],
    queryFn: getLoggedInUser,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[65vh] py-12 px-4">
        <div className="w-64 h-64 bg-gray-100/80 animate-pulse rounded-2xl mb-6" />
        <div className="h-8 w-48 bg-gray-200/80 animate-pulse rounded-lg mb-3" />
        <div className="h-4 w-72 bg-gray-100/80 animate-pulse rounded-md mb-8" />
        <div className="h-12 w-56 bg-gray-200/80 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[70vh] py-12 px-4 text-center overflow-hidden">
      
      {/* Background Accent Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Illustration */}
      <div className="relative mb-6 group">
        <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-500 -z-10" />
        <img
          src="https://assets.disqav.com/disqav/website.svg"
          width={380}
          height={380}
          alt="Setup website illustration"
          className="w-auto h-52 sm:h-64 object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Greeting Badge */}
      <div className="inline-flex font-figtree items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <Sparkles className="w-3.5 h-3.5 text-primary" />
        <span>Welcome to DISQAV, {user.name.split(' ')[0]}!</span>
      </div>

      {/* Main Heading */}
      <h1 className="text-3xl font-figtree sm:text-4xl font-extrabold font-title text-gray-900 tracking-tight max-w-lg mb-2">
        Build your first website
      </h1>

      {/* Subtitle / Brand Statement */}
      <p className="font-text font-figtree text-gray-500 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
        The website builder crafted for <span className="font-semibold text-gray-800">African Brands</span> by <span className="font-semibold text-gray-800">African Minds</span>.
      </p>

      {/* Primary Action Button */}
      <Link
        to="/create"
        className="group relative inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base py-3.5 px-7 rounded-xl shadow-lg shadow-primary/25 hover:shadow-secondary/30 active:scale-[0.98] transition-all duration-200"
      >
        <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        <span>Create Your First Website</span>
        <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform duration-200" />
      </Link>
    </div>
  );
}