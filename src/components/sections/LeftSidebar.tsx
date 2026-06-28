"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function LeftSidebar() {
  const [activeId, setActiveId] = useState<string>("");

  const links = [
    "About the 6-Month Long Expert-Level Course on Mastering Contract Drafting and Freelancing",
    "Why You Should Join This Course?",
    "Courses and Costs",
    "About Lawctopus Law School",
    "Structure of this Course",
    "9 Unique Elements of the Online Course",
    "How will this course help you?",
    "Who can enroll for this course?",
    "Course Developers and Faculty of this Course",
    "Course Fees",
    "Add-on Benefits",
    "Money Back Guarantee",
    "Eligibility Criteria",
    "How to Claim Your Refund",
    "Questions?",
    "Comparison of the 2 Courses",
    "Structure of this Course",
    "Career and Placement Support Provided to Students of Mastering Contract Drafting and Freelancing",
    "Meet Your Faculty and Coordinators for the Career Advancement Cell",
    "Building AI-Ready Legal Careers at Lawctopus Law School"
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the last intersecting entry to handle overlapping sections well
        const intersectingEntries = entries.filter((entry) => entry.isIntersecting);
        if (intersectingEntries.length > 0) {
          setActiveId(intersectingEntries[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -40% 0px" } // Adjust top/bottom margin to trigger when section is in upper middle
    );

    links.forEach((_, i) => {
      const el = document.getElementById(`section-${i}`);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="sticky top-24 pt-4 pb-8 pr-4 max-h-[calc(100vh-6rem)] overflow-y-auto hide-scrollbar">
      <h3 
        className="text-brand-red"
        style={{
          fontFamily: '"Outfit", sans-serif',
          fontSize: '16px',
          fontWeight: 700,
          marginBottom: '7px',
          padding: '20px 0',
          borderBottom: '1px solid #00000026'
        }}
      >
        What's Inside
      </h3>
      
      <nav className="flex flex-col space-y-4 border-l-2 border-gray-100">
        {links.map((link, i) => {
          const sectionId = `section-${i}`;
          const isActive = activeId === sectionId;
          return (
            <Link 
              key={i} 
              href={`#${sectionId}`}
              className={`transition-colors pl-4 -ml-[2px] border-l-2 block leading-tight
                ${isActive 
                  ? "text-black border-brand-red" 
                  : "text-gray-500 hover:text-gray-900 border-transparent hover:border-gray-300"
                }`}
              style={{
                fontFamily: '"Outfit", sans-serif',
                fontSize: '14px',
                fontWeight: isActive ? 700 : 400
              }}
            >
              {link}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
