import Link from "next/link";
import { MessageCircle, Share2, Link2 } from "lucide-react";

export default function ArticleHeader() {
  return (
    <div className="pt-6 font-serif">
      {/* Breadcrumbs */}
      <div 
        className="flex items-center text-brand-red font-medium mb-8 flex-wrap gap-1"
        style={{ fontSize: '0.85em', fontFamily: '"Outfit", sans-serif' }}
      >
        <Link href="#" className="hover:no-underline">Home</Link>
        <span>»</span>
        <Link href="#" className="hover:no-underline">Opportunities & Events</Link>
        <span>»</span>
        <Link href="#" className="hover:no-underline">Courses and Workshops</Link>
        <span>»</span>
        <span className="truncate max-w-[200px] sm:max-w-xs font-bold">Lawctopus' 6-Month Long Course 'Mastering Contract Drafting and Freel...</span>
        
        {/* Top right share icons */}
        <div className="ml-auto flex items-center gap-3 text-gray-400">
          <svg className="w-4 h-4 cursor-pointer hover:text-gray-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
          <svg className="w-4 h-4 cursor-pointer hover:text-gray-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
          </svg>
          <svg className="w-4 h-4 cursor-pointer hover:text-gray-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"/>
          </svg>
          <MessageCircle className="w-4 h-4 cursor-pointer hover:text-gray-700" />
          <svg className="w-4 h-4 cursor-pointer hover:text-gray-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z"/>
          </svg>
          <Link2 className="w-4 h-4 cursor-pointer hover:text-gray-700" />
        </div>
      </div>

      {/* Main Title */}
      <h1 
        className="font-bold text-black m-0 p-0"
        style={{ 
          fontFamily: '"Outfit", sans-serif',
          fontSize: '36px',
          lineHeight: '45px'
        }}
      >
        Lawctopus’ 6-Month Long Course ‘Mastering Contract Drafting and<br className="hidden xl:block" /> Freelancing’ [July 1 – December 31]: Register by June 30!
      </h1>

      {/* Author & Meta */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 mt-8 pb-5 mb-10 gap-4 font-sans">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full flex-shrink-0 overflow-hidden flex items-center justify-center font-bold text-gray-800 text-lg bg-brand-yellow">
             AA
          </div>
          <div>
            <p className="text-[13px] text-gray-500">
              by <span 
                  className="text-black"
                  style={{
                    fontFamily: '"Outfit", sans-serif',
                    fontSize: '14px',
                    fontWeight: 700
                  }}
                 >
                   Aditya Aryan
                 </span>
            </p>
            <p className="text-[13px] text-gray-500 mt-0.5">Jun 27, 2026</p>
          </div>
        </div>
        
        <div className="flex items-center gap-5">
          <span 
            className="font-bold text-[13px]"
            style={{
              color: '#007443',
              background: '#f5fff1',
              padding: '6px 12px',
              borderRadius: '4px',
              border: '1px solid #00744396'
            }}
          >
            Ongoing
          </span>
          <div className="flex items-center gap-4 text-gray-400 text-[13px] font-medium">
            <span className="flex items-center gap-1.5"><Share2 className="w-[15px] h-[15px]"/> 21</span>
            <span className="flex items-center gap-1.5"><MessageCircle className="w-[15px] h-[15px]"/> 2</span>
          </div>
          <Link href="#register" className="bg-brand-red hover:bg-brand-red-hover text-white px-5 py-2.5 rounded-sm font-bold text-[14px] transition-colors shadow-sm ml-2">
            Enroll Now
          </Link>
        </div>
      </div>
    </div>
  );
}
