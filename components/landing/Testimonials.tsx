import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Jaskirat Singh",
    subtitle: "Canada Student Visa",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    quote:
      "VisaPath made my dream of studying in Canada come true. The process was smooth and their team was always there to help.",
  },
  {
    name: "Anjali Gupta",
    subtitle: "IELTS Score: 8.5",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
    quote:
      "The AI-powered coaching is incredible. The personalized feedback and mock tests really helped me get my target score.",
  },
  {
    name: "Simran Kaur",
    subtitle: "Australia Work Visa",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    quote:
      "I got my work visa for Australia thanks to the diligent team at VisaPath. They handled all the paperwork and made it seem so easy.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-32 bg-gray-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Stories of Success
          </h2>
          <p className="max-w-[700px] mx-auto text-gray-400 md:text-lg">
            Hear from our clients who are now living their dreams across the
            globe.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-16">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="p-8 bg-gray-800/50 rounded-lg shadow-lg border border-gray-700/50"
            >
              <div className="flex items-center gap-4 mb-4">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-sm text-indigo-400">{t.subtitle}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-gray-400 italic">"{t.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
