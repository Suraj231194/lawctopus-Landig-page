import Link from "next/link";
import { Globe, Briefcase, Camera, Video, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
                <span className="text-brand-blue font-heading font-bold text-xl">L</span>
              </div>
              <span className="font-heading font-bold text-2xl text-white tracking-tight">Lawctopus</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              For law students in India: internships, things to do, advice on career in law.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Briefcase className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Camera className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Video className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Home</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Advertise with us</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Opportunities</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Internships</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Jobs</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Call for Papers</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Courses</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Legal</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Lawctopus. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Designed & Developed as a replica.</p>
        </div>
      </div>
    </footer>
  );
}
