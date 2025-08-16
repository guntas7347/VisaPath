import Link from "next/link";
import Image from "next/image";
import { Star, Plane } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact" },
];

const visaSuccesses = [
  {
    name: "Jaskirat Singh",
    country: "Canada",
    type: "Student Visa",
    image: "https://placehold.co/100x100.png",
    hint: "happy person",
    story:
      "VisaPath was incredible! They handled my student visa for Canada flawlessly. The team was supportive and knowledgeable, making a complex process feel simple. I'm now studying at my dream university, all thanks to them.",
  },
  {
    name: "Simran Kaur",
    country: "Australia",
    type: "Work Visa",
    image: "https://placehold.co/100x100.png",
    hint: "professional woman",
    story:
      "Getting my work visa for Australia seemed daunting, but VisaPath made it a breeze. Their expertise and attention to detail were exceptional. I highly recommend their services to anyone looking to work abroad.",
  },
  {
    name: "Raj Patel",
    country: "USA",
    type: "Tourist Visa",
    image: "https://placehold.co/100x100.png",
    hint: "smiling man",
    story:
      "My family's trip to the USA was a dream come true, and VisaPath helped make it happen. They managed our tourist visas efficiently, and we had no issues at all. A truly professional service!",
  },
  {
    name: "Priya Sharma",
    country: "United Kingdom",
    type: "Student Visa",
    image: "https://placehold.co/100x100.png",
    hint: "college student",
    story:
      "I am so grateful to VisaPath for their help with my UK student visa. They guided me through every single step and were always available to answer my questions. A five-star experience!",
  },
  {
    name: "Amit Kumar",
    country: "Canada",
    type: "Work Visa",
    image: "https://placehold.co/100x100.png",
    hint: "software engineer",
    story:
      "The team at VisaPath is fantastic. They secured my work visa for Canada much faster than I expected. Their professional approach gave me peace of mind throughout the application process.",
  },
  {
    name: "Neha Verma",
    country: "Australia",
    type: "Student Visa",
    image: "https://placehold.co/100x100.png",
    hint: "woman graduate",
    story:
      "From selecting a university to getting my visa sticker, VisaPath was with me all the way. Their personalized support for my Australian student visa was invaluable. Thank you, VisaPath!",
  },
];

export default function SuccessStoriesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-200">
      <header className="sticky top-0 z-50 w-full border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold text-white"
          >
            <Plane className="h-7 w-7 text-indigo-400" />
            <span>VisaPath</span>
          </Link>
          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/login"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors h-10 px-6 py-2 bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-700"
          >
            Student Login
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                Our <span className="text-indigo-400">Wall of Success</span>
              </h1>
              <p className="mt-4 text-lg text-gray-400">
                We take pride in our clients' achievements. Read about their
                journeys and how we helped them reach their goals.
              </p>
            </div>

            <div className="grid gap-8 mt-16 md:grid-cols-2 lg:grid-cols-3">
              {visaSuccesses.map((story) => (
                <div
                  key={story.name}
                  className="p-8 bg-gray-800/50 rounded-lg shadow-lg border border-gray-700/50 flex flex-col transition-all duration-300 hover:border-indigo-500/50 hover:shadow-indigo-500/10 hover:-translate-y-2"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <Image
                      src={story.image}
                      data-ai-hint={story.hint}
                      alt={story.name}
                      width={60}
                      height={60}
                      className="rounded-full border-2 border-indigo-500"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {story.name}
                      </h3>
                      <p className="text-sm font-medium text-indigo-400">
                        {story.country} - {story.type}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 my-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-400 italic">"{story.story}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800/50">
        <div className="container mx-auto py-8 px-4 md:px-6 text-center text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} VisaPath. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
