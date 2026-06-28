import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sneha Sharma",
      role: "Law Student, NLU Delhi",
      content: "This course completely changed my perspective on contract drafting. The practical assignments and feedback from tier-1 law firm partners were invaluable. I landed an internship at a top firm right after completing this course.",
      rating: 5
    },
    {
      id: 2,
      name: "Rahul Verma",
      role: "Independent Practitioner",
      content: "The freelancing module alone is worth the fee. I learned how to set up my Upwork profile properly and landed my first international client within a month. Highly recommend to anyone looking to start their independent practice.",
      rating: 5
    }
  ];

  return (
    <div className="my-16">
      <h2 className="text-3xl font-heading font-bold text-brand-blue mb-8 text-center">What Our Alumni Say</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-brand-yellow text-brand-yellow" />
              ))}
            </div>
            <p className="text-gray-700 italic mb-6">"{testimonial.content}"</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-blue/10 rounded-full flex items-center justify-center">
                <span className="text-brand-blue font-bold font-heading">{testimonial.name.charAt(0)}</span>
              </div>
              <div>
                <h4 className="font-bold text-brand-blue">{testimonial.name}</h4>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
