"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQSection() {
  const faqs = [
    {
      question: "Who is this course for?",
      answer: "This course is ideal for law students (3rd year onwards), recent graduates, practicing advocates who want to upskill, and legal professionals looking to build an independent freelancing career."
    },
    {
      question: "Are the live classes recorded?",
      answer: "Yes, all live sessions are recorded and made available to the enrolled students within 24 hours. You get lifetime access to these recordings."
    },
    {
      question: "What is the refund policy?",
      answer: "We offer a 100% no-questions-asked refund if you decide to opt out within the first 7 days of the course commencement."
    },
    {
      question: "Will I get practical assignments?",
      answer: "Absolutely! The core focus of this course is practical application. You will be drafting multiple contracts throughout the course, and our experts will provide personalized feedback."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="my-16">
      <h2 className="text-3xl font-heading font-bold text-brand-blue mb-8 text-center">Frequently Asked Questions</h2>
      
      <div className="space-y-4 max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`border rounded-lg overflow-hidden transition-all duration-200 ${
              openIndex === index ? 'border-brand-orange bg-brand-orange/5' : 'border-gray-200 bg-white'
            }`}
          >
            <button
              className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
              onClick={() => toggleFaq(index)}
            >
              <span className={`font-semibold text-lg ${openIndex === index ? 'text-brand-orange' : 'text-brand-blue'}`}>
                {faq.question}
              </span>
              {openIndex === index ? (
                <ChevronUp className="w-5 h-5 text-brand-orange flex-shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
              )}
            </button>
            
            {openIndex === index && (
              <div className="p-5 pt-0 text-gray-700">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
