import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex justify-between items-center">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              {/* Approximating the Lawctopus logo */}
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gray-800 tracking-tight flex items-baseline">
                  <span className="text-brand-orange text-2xl mr-px">L</span>awctopus
                </span>
                <span className="text-[10px] text-gray-500 font-medium tracking-wide">The Home of Legal Careers</span>
              </div>
            </Link>
          </div>

          {/* Center Title (Hidden on mobile) */}
          <div className="hidden md:flex flex-col items-center justify-center text-center">
            <h2 className="text-[#0b1f3f] font-bold text-[22px] leading-tight">
              Expert Course on 'Mastering Contract Drafting and Freelancing'
            </h2>
            <p className="text-[#0b1f3f] text-[15px] font-bold mt-0.5">
              July 1 – December 31
            </p>
          </div>

          {/* Right Section (Enroll Button) */}
          <div className="flex items-center">
            <Link href="#register" className="bg-[#A4101A] hover:bg-[#8A0D15] text-white px-6 py-2 rounded font-bold text-sm transition-colors shadow-sm">
              Enroll Now
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}
