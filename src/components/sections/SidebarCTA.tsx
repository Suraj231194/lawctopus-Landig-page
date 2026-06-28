import { Shield, Clock, Award, Check } from "lucide-react";
import Link from "next/link";

export default function SidebarCTA() {
  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden sticky top-28">
      {/* Header */}
      <div className="bg-brand-blue p-6 text-center">
        <h3 className="text-white font-heading font-bold text-2xl mb-2">Registration Open</h3>
        <div className="inline-block bg-white/20 text-white text-sm font-medium px-3 py-1 rounded-full mb-4 backdrop-blur-sm">
          Batch Starts: July 1
        </div>
        <div className="flex items-center justify-center gap-2 text-white">
          <span className="text-3xl font-bold">₹12,500</span>
          <span className="text-gray-300 line-through text-lg">₹15,000</span>
        </div>
        <p className="text-brand-orange text-sm font-medium mt-2">Special Early Bird Pricing</p>
      </div>

      {/* Body */}
      <div className="p-6">
        <ul className="space-y-4 mb-8">
          <li className="flex items-center gap-3 text-gray-700">
            <Clock className="w-5 h-5 text-brand-orange flex-shrink-0" />
            <span>Registration closes June 30</span>
          </li>
          <li className="flex items-center gap-3 text-gray-700">
            <Award className="w-5 h-5 text-brand-orange flex-shrink-0" />
            <span>Certificate of Completion</span>
          </li>
          <li className="flex items-center gap-3 text-gray-700">
            <Shield className="w-5 h-5 text-brand-orange flex-shrink-0" />
            <span>100% Refund Policy (7 Days)</span>
          </li>
          <li className="flex items-center gap-3 text-gray-700">
            <Check className="w-5 h-5 text-brand-orange flex-shrink-0" />
            <span>Lifetime Access to Recordings</span>
          </li>
        </ul>

        <Link href="#" className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-lg py-4 rounded-md transition-colors flex items-center justify-center shadow-lg shadow-brand-orange/20 mb-4">
          Enroll Now
        </Link>
        
        <p className="text-center text-sm text-gray-500">
          Have queries? <Link href="#" className="text-brand-blue font-semibold hover:underline">Contact Us</Link>
        </p>
      </div>
      
      {/* Footer */}
      <div className="bg-gray-50 p-4 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Secure Payment via Razorpay</p>
      </div>
    </div>
  );
}
