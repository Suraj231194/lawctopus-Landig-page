import { CheckCircle } from "lucide-react";

export default function CourseOverview() {
  const highlights = [
    "Learn to draft 50+ commercial contracts from scratch",
    "Live sessions with partners from tier-1 law firms",
    "Detailed feedback on your drafting assignments",
    "Modules on negotiating contracts effectively",
    "Dedicated modules on building a freelancing practice",
    "Certificate of Merit and Completion",
    "Access to a closed community of alumni and experts",
    "100% refund policy within 7 days of course commencement"
  ];

  return (
    <div className="w-full">
      <div className="prose prose-lg max-w-none text-gray-700">
        <h2 className="text-3xl font-heading font-bold text-brand-blue mb-6">About the Course</h2>
        <p className="mb-6">
          Lawctopus Law School is thrilled to announce the launch of our most comprehensive program yet: The 6-Month Advanced Course on <strong>Mastering Contract Drafting and Freelancing</strong>.
        </p>
        <p className="mb-8">
          Contract drafting is the most fundamental skill for any lawyer, law student, or legal professional. Whether you are aiming for a tier-1 law firm, an in-house counsel role, or planning to build an independent freelancing practice, mastering contracts is non-negotiable. This course goes beyond theory and focuses heavily on practical application, drafting exercises, and the business of freelancing.
        </p>

        <div className="bg-brand-gray rounded-xl p-8 mb-10 border border-gray-200">
          <h3 className="text-2xl font-heading font-bold text-brand-blue mb-6 mt-0">Course Highlights</h3>
          <ul className="space-y-4 m-0 p-0 list-none">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-brand-orange flex-shrink-0 mt-0.5" />
                <span className="font-medium text-gray-800">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <h2 className="text-3xl font-heading font-bold text-brand-blue mb-6">Why this course?</h2>
        <p className="mb-4">
          Most law schools teach you the Indian Contract Act, but they rarely teach you how to draft a Shareholder's Agreement, a Master Service Agreement, or a Non-Disclosure Agreement from scratch. 
        </p>
        <p className="mb-8">
          This course bridges that gap. Over 6 months, you will draft, review, and negotiate various types of commercial contracts. Furthermore, we recognize that many legal professionals want to monetize this skill independently. That's why we've included dedicated modules on setting up your profiles on Upwork, Fiverr, and LinkedIn to attract international clients.
        </p>

        <h2 className="text-3xl font-heading font-bold text-brand-blue mb-6">Syllabus Overview</h2>
        <div className="space-y-6 mb-10">
          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h4 className="text-xl font-bold text-brand-blue mb-2">Module 1: Basics of Contract Law & Boilerplate Clauses</h4>
            <p className="text-gray-600 mb-0">Understanding the anatomy of a contract, execution, representation & warranties, indemnification, and dispute resolution clauses.</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h4 className="text-xl font-bold text-brand-blue mb-2">Module 2: Employment & Consultant Contracts</h4>
            <p className="text-gray-600 mb-0">Drafting NDAs, Employment Agreements, Independent Contractor Agreements, and Non-Compete Agreements.</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h4 className="text-xl font-bold text-brand-blue mb-2">Module 3: Tech, IP & Media Contracts</h4>
            <p className="text-gray-600 mb-0">Software License Agreements, SaaS Agreements, IP Assignment, and Influencer Agreements.</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h4 className="text-xl font-bold text-brand-blue mb-2">Module 4: Corporate & Commercial Contracts</h4>
            <p className="text-gray-600 mb-0">Term Sheets, Shareholder Agreements, Vendor Agreements, and Franchise Agreements.</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h4 className="text-xl font-bold text-brand-blue mb-2">Module 5: The Business of Freelancing</h4>
            <p className="text-gray-600 mb-0">Client acquisition, pricing your services, Upwork/Fiverr masterclass, and building a personal brand on LinkedIn.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
