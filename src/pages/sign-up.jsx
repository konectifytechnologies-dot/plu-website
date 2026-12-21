import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import RegisterForm from '@/Features/Authentication/Components/Form/RegisterForm';

// Sample Showcase Cards for the Vertical Marquee
const SHOWCASE_COL_1 = [
  {
    id: 1,
    title: 'Galactic Outdoor Tribe',
    category: 'https://galacticoutdoortribe.com/',
    image: "https://assets.disqav.com/images/gala.webp",
  },
  {
    id: 2,
    title: "Mzuka Community Initiatives",
    category: "https://mzukacommunityinitiatives.org/",
    image: "https://assets.disqav.com/images/mzuka.webp",
  },
  {
    id: 3,
    title: "E Flowers And Events",
    category: "https://eflowersandevents.com",
    image: "https://assets.disqav.com/images/eflowers.webp",
  },
  {
    id: 4,
    title: "Atla Global Assist",
    category: "https://atla.co.ke",
    image: "https://assets.disqav.com/images/atla.webp",
  },
  {
    id: 5,
    title: "1dsFund",
    category: "https://1dsfund.com",
    image:"https://assets.disqav.com/images/1dsfund.webp",
  },
];



export default function SignUpPage() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Signing up with email:', email);
  };

  return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center font-sans antialiased">
      <div className="w-full max-w-7xl min-h-screen lg:min-h-[90vh] flex rounded-3xl overflow-hidden my-0 lg:my-6 border-0 lg:border border-gray-100 lg:shadow-2xl">
        
        {/* ================= LEFT SECTION: SIGN UP FORM ================= */}
        <div className="w-full lg:w-[45%] xl:w-[40%] p-8 sm:p-12 md:p-16 flex flex-col justify-between bg-white z-10">
          
          {/* Top Logo / Brand Badge */}
          <div>
            <div className="flex items-center gap-2">
              {/* Brand Icon Inspired by Image */}
              <img src="/disqav-main.png" width={200} height={200} alt="Disqav Logo" />
            </div>
          </div>

          {/* Main Form Content */}
          <div className="my-auto py-8">
            <div className="text-center sm:text-left mb-8">
              <h1 className="text-3xl font-figtree sm:text-4xl font-extrabold text-primary tracking-tight mb-3">
                Create your free account
              </h1>
              <p className="text-base text-gray-500 font-figtree leading-relaxed">
                Join 100 + Businesses that built their websites with DISQAV
              </p>
            </div>

            <RegisterForm />
            {/*<form onSubmit={handleSubmit} className="space-y-4 mb-6">
              <div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full px-5 py-3.5 bg-gray-100/80 border border-transparent rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all text-base font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-2xl shadow-lg shadow-gray-900/10 hover:shadow-gray-900/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-base"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>*/}

            {/* Divider */}
            <div className="relative flex py-2 items-center mb-6">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink mx-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Or continue with
              </span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>
          </div>

          {/* Footer Badge */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
            <span>© 2026 Disqav Inc.</span>
            <span className="flex items-center gap-1 font-medium text-gray-500">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Powered by AI
            </span>
          </div>
        </div>

        {/* ================= RIGHT SECTION: VERTICAL MARQUEE SLIDER ================= */}
        <div className="hidden lg:flex flex-1 bg-gray-50/80 p-8 flex-col justify-between relative overflow-hidden border-l border-gray-100">
          
          {/* Top Fade Gradient Mask */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-gray-50/90 to-transparent z-10 pointer-events-none" />

          {/* Vertical Marquee Columns Container */}
          <div className="grid grid-cols-2 gap-5 h-[680px] overflow-hidden my-auto">
            
            {/* Column 1 - Moving UP */}
            <div className="flex flex-col gap-5 animate-marquee-up">
              {[...SHOWCASE_COL_1, ...SHOWCASE_COL_1].map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="group bg-white rounded-2xl p-2.5 border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-video rounded-md overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="pt-2.5 px-1">
                    <h4 className="font-semibold text-gray-900 text-sm truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">
                      {item.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-5 animate-marquee-down">
              {[...SHOWCASE_COL_1, ...SHOWCASE_COL_1].map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="group bg-white rounded-2xl p-2.5 border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-video rounded-md overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="pt-2.5 px-1">
                    <h4 className="font-semibold text-gray-900 text-sm truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">
                      {item.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>

        

          </div>



          

        </div>

      </div>
    </div>
  );
}