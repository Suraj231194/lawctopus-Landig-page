import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LeftSidebar from "@/components/sections/LeftSidebar";
import ArticleBody from "@/components/sections/ArticleBody";
import ArticleHeader from "@/components/sections/ArticleHeader";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-grow">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Main Top Header area which spans full width of the container */}
          <ArticleHeader />

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">

            {/* Left Sidebar - Sticky TOC (Hidden on mobile) */}
            <aside className="hidden lg:block lg:w-[25%] flex-shrink-0 relative">
              <LeftSidebar />
            </aside>

            {/* Right Content Area - Article */}
            <div className="w-full lg:w-[75%]">
              <ArticleBody />
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
