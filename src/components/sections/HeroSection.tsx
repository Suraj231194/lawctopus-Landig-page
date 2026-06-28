import { Calendar, Clock, MapPin, Users, ChevronRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-brand-blue pt-12 pb-20 md:pt-16 md:pb-24 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-brand-orange opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-400 opacity-10 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* Left content */}
          <div className="w-full md:w-3/5">
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-brand-orange text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                Lawctopus Law School
              </span>
              <span className="text-gray-300 text-sm font-medium">Batch 28</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Mastering Contract Drafting and Freelancing
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              A 6-Month comprehensive course. 55+ Live sessions. Practical assignments. Dedicated career and freelancing support.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-brand-orange mt-1" />
                <div>
                  <p className="text-white font-medium">Starts July 1</p>
                  <p className="text-gray-400 text-sm">Registrations end June 30</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-orange mt-1" />
                <div>
                  <p className="text-white font-medium">6 Months Duration</p>
                  <p className="text-gray-400 text-sm">Self-paced + Live Classes</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-brand-orange mt-1" />
                <div>
                  <p className="text-white font-medium">For Law Students & Lawyers</p>
                  <p className="text-gray-400 text-sm">Beginner to Advanced</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange mt-1" />
                <div>
                  <p className="text-white font-medium">100% Online</p>
                  <p className="text-gray-400 text-sm">Learn from anywhere</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#pricing" className="bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-4 rounded-md font-bold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/30">
                Register Now <ChevronRight className="w-5 h-5" />
              </Link>
              <Link href="#curriculum" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-md font-bold text-lg transition-colors flex items-center justify-center">
                View Curriculum
              </Link>
            </div>
          </div>
          
          {/* Right Image / Video Placeholder */}
          <div className="w-full md:w-2/5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 bg-gray-800 aspect-[4/5] md:aspect-[3/4] flex flex-col items-center justify-center p-6 text-center">
               <div className="w-24 h-24 bg-brand-orange/20 rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 className="w-12 h-12 text-brand-orange" />
               </div>
               <h3 className="text-2xl font-bold text-white mb-2">Join 10,000+ Students</h3>
               <p className="text-gray-400 mb-8">Who have upgraded their contract drafting skills.</p>
               
               {/* Decorative elements to look like a course image */}
               <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-brand-blue to-transparent"></div>
               <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 w-full border border-white/10 z-10 text-left">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-orange to-yellow-400"></div>
                    <div>
                      <p className="text-white text-sm font-bold">Expert Instructors</p>
                      <p className="text-gray-400 text-xs">Top Tier Law Firms</p>
                    </div>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-brand-orange w-3/4 h-full"></div>
                  </div>
                  <p className="text-right text-xs text-brand-orange mt-1 font-medium">Highly Rated</p>
               </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
