// import { BookOpen, Globe, Plane, Star, CheckCircle } from "lucide-react";
// import Link from "next/link";
// import Image from "next/image";
// import Testimonials from "@/components/landing/Testimonials";

// const navLinks = [
//   { href: "#services", label: "Services" },
//   { href: "#testimonials", label: "Testimonials" },
//   { href: "#contact", label: "Contact" },
// ];

// export default function Home() {
//   return (
//     <div className="flex flex-col min-h-screen bg-white text-gray-800">
//       {/* Header */}
//       <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-sm">
//         <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
//           <Link href="/" className="flex items-center gap-2 font-bold text-lg">
//             <Plane className="h-6 w-6 text-blue-600" />
//             <span>VisaPath</span>
//           </Link>
//           <nav className="hidden md:flex gap-6">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
//               >
//                 {link.label}
//               </Link>
//             ))}
//           </nav>
//           <Link
//             href="/login"
//             className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors h-10 px-4 py-2 bg-blue-600 text-white hover:bg-blue-700"
//           >
//             Student Login
//           </Link>
//         </div>
//       </header>

//       <main className="flex-1">
//         {/* Hero Section */}
//         <section className="w-full py-10 md:py-20">
//           <div className="container mx-auto px-4 md:px-6">
//             <div className="grid gap-8 md:grid-cols-2 md:items-center">
//               <div className="space-y-6">
//                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
//                   Your Global Journey Starts Here
//                 </h1>
//                 <p className="max-w-[600px] text-gray-600 md:text-xl">
//                   Expert guidance for student, work, and tourist visas. We make
//                   your dream of going abroad a reality.
//                 </p>
//                 <div className="flex flex-col sm:flex-row gap-4">
//                   <Link
//                     href="#contact"
//                     className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors h-11 px-8 bg-blue-600 text-white hover:bg-blue-700"
//                   >
//                     Get Started
//                   </Link>
//                   <Link
//                     href="#services"
//                     className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors border border-gray-300 bg-white hover:bg-gray-100 h-11 px-8"
//                   >
//                     Learn More
//                   </Link>
//                 </div>
//               </div>
//               <div className="relative h-64 md:h-auto">
//                 <Image
//                   src="https://images.pexels.com/photos/1164572/pexels-photo-1164572.jpeg"
//                   alt="Happy student traveling"
//                   width={600}
//                   height={400}
//                   className="rounded-xl shadow-lg object-cover w-full h-full"
//                   data-ai-hint="happy student travel"
//                 />
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Services Section */}
//         <section id="services" className="w-full py-20 md:py-32 bg-gray-50">
//           <div className="container mx-auto px-4 md:px-6">
//             <div className="text-center space-y-4">
//               <h2 className="text-3xl md:text-4xl font-bold">Our Services</h2>
//               <p className="max-w-[700px] mx-auto text-gray-600 md:text-lg">
//                 We offer a comprehensive suite of services to ensure your visa
//                 application is seamless and successful.
//               </p>
//             </div>
//             <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mt-12">
//               <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow">
//                 <div className="p-4 bg-blue-100 rounded-full mb-4">
//                   <Plane className="h-8 w-8 text-blue-600" />
//                 </div>
//                 <h3 className="text-xl font-bold mb-2">Student Visas</h3>
//                 <p className="text-gray-600">
//                   Personalized guidance to study in top universities worldwide.
//                 </p>
//               </div>
//               <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow">
//                 <div className="p-4 bg-blue-100 rounded-full mb-4">
//                   <Globe className="h-8 w-8 text-blue-600" />
//                 </div>
//                 <h3 className="text-xl font-bold mb-2">Work Visas</h3>
//                 <p className="text-gray-600">
//                   Navigate work permits and immigration with our expert
//                   assistance.
//                 </p>
//               </div>
//               <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow">
//                 <div className="p-4 bg-blue-100 rounded-full mb-4">
//                   <Plane className="h-8 w-8 text-blue-600" />
//                 </div>
//                 <h3 className="text-xl font-bold mb-2">Tourist Visas</h3>
//                 <p className="text-gray-600">
//                   Explore the world with our hassle-free tourist visa services.
//                 </p>
//               </div>
//               <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow">
//                 <div className="p-4 bg-blue-100 rounded-full mb-4">
//                   <BookOpen className="h-8 w-8 text-blue-600" />
//                 </div>
//                 <h3 className="text-xl font-bold mb-2">Test Preparation</h3>
//                 <p className="text-gray-600">
//                   Achieve your desired score in IELTS, TOEFL, and PTE exams.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Why Choose Us Section */}
//         <section className="w-full py-20 md:py-32">
//           <div className="container mx-auto px-4 md:px-6">
//             <div className="grid md:grid-cols-2 gap-12 items-center">
//               <div>
//                 <Image
//                   src="https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg"
//                   alt="Visa consultant"
//                   width={600}
//                   height={500}
//                   className="rounded-xl shadow-lg"
//                   data-ai-hint="consultant office"
//                 />
//               </div>
//               <div className="space-y-6">
//                 <h2 className="text-3xl md:text-4xl font-bold">
//                   Why Choose VisaPath?
//                 </h2>
//                 <p className="text-gray-600 md:text-lg">
//                   We are committed to your success. Our experienced consultants
//                   provide personalized support at every step.
//                 </p>
//                 <ul className="space-y-4">
//                   <li className="flex items-start gap-4">
//                     <CheckCircle className="h-6 w-6 text-green-500 mt-1" />
//                     <div>
//                       <h4 className="font-semibold">High Success Rate</h4>
//                       <p className="text-gray-600">
//                         Our meticulous approach ensures the highest chances of
//                         visa approval.
//                       </p>
//                     </div>
//                   </li>
//                   <li className="flex items-start gap-4">
//                     <CheckCircle className="h-6 w-6 text-green-500 mt-1" />
//                     <div>
//                       <h4 className="font-semibold">Expert Consultants</h4>
//                       <p className="text-gray-600">
//                         A dedicated team of professionals with years of
//                         experience.
//                       </p>
//                     </div>
//                   </li>
//                   <li className="flex items-start gap-4">
//                     <CheckCircle className="h-6 w-6 text-green-500 mt-1" />
//                     <div>
//                       <h4 className="font-semibold">Transparent Process</h4>
//                       <p className="text-gray-600">
//                         We maintain complete transparency, keeping you informed
//                         throughout.
//                       </p>
//                     </div>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Testimonials Section */}
//         <Testimonials />

//         {/* Contact CTA Section */}
//         <section id="contact" className="w-full py-20 md:py-32">
//           <div className="container mx-auto px-4 md:px-6">
//             <div className="bg-blue-600 text-white rounded-lg p-12 text-center">
//               <h2 className="text-3xl font-bold">
//                 Ready to Start Your Journey?
//               </h2>
//               <p className="mt-2 max-w-xl mx-auto">
//                 Contact us today for a free consultation and let's make your
//                 global aspirations a reality.
//               </p>
//               <div className="mt-6">
//                 <Link
//                   href="/success-stories"
//                   className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-white text-blue-600 hover:bg-gray-100 h-11 px-8"
//                 >
//                   Contact Us Now
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-50 border-t">
//         <div className="container mx-auto py-12 px-4 md:px-6">
//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
//             <div className="space-y-4">
//               <Link
//                 href="/"
//                 className="flex items-center gap-2 font-bold text-lg"
//               >
//                 <Plane className="h-6 w-6 text-blue-600" />
//                 <span>VisaPath</span>
//               </Link>
//               <p className="text-gray-600">
//                 Your trusted partner for global education and career goals.
//               </p>
//             </div>
//             <div>
//               <h3 className="text-lg font-semibold">Quick Links</h3>
//               <ul className="mt-4 space-y-2">
//                 <li>
//                   <Link href="/" className="text-gray-600 hover:text-blue-600">
//                     Home
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     href="#services"
//                     className="text-gray-600 hover:text-blue-600"
//                   >
//                     Services
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     href="#testimonials"
//                     className="text-gray-600 hover:text-blue-600"
//                   >
//                     Testimonials
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     href="/login"
//                     className="text-gray-600 hover:text-blue-600"
//                   >
//                     Student Login
//                   </Link>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="text-lg font-semibold">Services</h3>
//               <ul className="mt-4 space-y-2">
//                 <li className="text-gray-600">Student Visas</li>
//                 <li className="text-gray-600">Work Visas</li>
//                 <li className="text-gray-600">Tourist Visas</li>
//                 <li className="text-gray-600">Test Preparation</li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="text-lg font-semibold">Contact Us</h3>
//               <address className="mt-4 space-y-2 not-italic text-gray-600">
//                 <p>123 Visa Lane, Migration City, 12345</p>
//                 <p>
//                   <a href="tel:+1234567890" className="hover:text-blue-600">
//                     (123) 456-7890
//                   </a>
//                 </p>
//                 <p>
//                   <a
//                     href="mailto:info@visapath.com"
//                     className="hover:text-blue-600"
//                   >
//                     info@visapath.com
//                   </a>
//                 </p>
//               </address>
//             </div>
//           </div>
//           <div className="mt-8 border-t pt-8 text-center text-gray-500">
//             <p>
//               &copy; {new Date().getFullYear()} VisaPath. All rights reserved.
//             </p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

import {
  BookOpen,
  Globe,
  Plane,
  Star,
  CheckCircle,
  ArrowRight,
  BrainCircuit,
  Rocket,
  Users,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import TestimonialsSection from "@/components/landing/Testimonials";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-200">
      {/* Header */}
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
        {/* Hero Section */}
        <section className="relative w-full py-10 md:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-indigo-900/50 z-0"></div>
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(129 140 248 / 0.2)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e")`,
            }}
          ></div>
          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div className="space-y-6 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                  Navigate Your Future, <br />{" "}
                  <span className="text-indigo-400">Globally</span>
                </h1>
                <p className="max-w-[600px] mx-auto md:mx-0 text-gray-300 md:text-xl">
                  Leveraging cutting-edge strategy and expert insights to make
                  your dream of going abroad a reality. Student, work, or
                  tourist visas—your journey begins now.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Link
                    href="#contact"
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors h-12 px-8 bg-indigo-600 text-white shadow-lg hover:bg-indigo-700"
                  >
                    Get Started <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              </div>
              <div className="relative h-64 md:h-auto">
                <Image
                  src="https://images.pexels.com/photos/370717/pexels-photo-370717.jpeg"
                  alt="Globe showing travel paths"
                  width={600}
                  height={400}
                  className="rounded-xl shadow-2xl shadow-indigo-900/50 object-cover w-full h-full opacity-80"
                  data-ai-hint="futuristic globe travel"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="w-full py-20 md:py-32 bg-gray-900">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                The VisaPath Advantage
              </h2>
              <p className="max-w-[700px] mx-auto text-gray-400 md:text-lg">
                A streamlined, tech-driven approach to global mobility. We
                provide end-to-end services with precision and care.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mt-16">
              <div className="flex flex-col text-left p-8 bg-gray-800/50 rounded-lg shadow-lg border border-gray-700/50 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-indigo-500/10 hover:-translate-y-2">
                <div className="mb-4">
                  <Plane className="h-10 w-10 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  Student Visas
                </h3>
                <p className="text-gray-400">
                  Unlock opportunities at top universities with our personalized
                  application strategies.
                </p>
              </div>
              <div className="flex flex-col text-left p-8 bg-gray-800/50 rounded-lg shadow-lg border border-gray-700/50 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-indigo-500/10 hover:-translate-y-2">
                <div className="mb-4">
                  <Globe className="h-10 w-10 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  Work & Tourist Visas
                </h3>
                <p className="text-gray-400">
                  Navigate complex immigration requirements for work permits and
                  tourist visas seamlessly.
                </p>
              </div>
              <div className="flex flex-col text-left p-8 bg-gray-800/50 rounded-lg shadow-lg border border-gray-700/50 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-indigo-500/10 hover:-translate-y-2">
                <div className="mb-4">
                  <BrainCircuit className="h-10 w-10 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  AI-Powered Coaching
                </h3>
                <p className="text-gray-400">
                  Achieve top scores in IELTS, TOEFL & PTE with our advanced,
                  AI-driven test preparation.
                </p>
              </div>
              <div className="flex flex-col text-left p-8 bg-gray-800/50 rounded-lg shadow-lg border border-gray-700/50 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-indigo-500/10 hover:-translate-y-2">
                <div className="mb-4">
                  <Rocket className="h-10 w-10 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  Success Guarantee
                </h3>
                <p className="text-gray-400">
                  Our high success rate is backed by a meticulous,
                  results-oriented process for every client.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="w-full py-20 md:py-32 bg-black/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-indigo-700 to-purple-600 rounded-xl blur opacity-25"></div>
                <Image
                  src="https://images.pexels.com/photos/9242837/pexels-photo-9242837.jpeg"
                  alt="Visa consultant"
                  width={600}
                  height={500}
                  className="relative rounded-xl shadow-2xl"
                  data-ai-hint="consultant office futuristic"
                />
              </div>
              <div className="space-y-8">
                <div>
                  <div className="inline-block px-4 py-1 text-sm font-semibold tracking-wider text-indigo-300 bg-indigo-900/50 rounded-full mb-4">
                    Why Choose VisaPath?
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    Your Success is Our Blueprint
                  </h2>
                </div>
                <p className="text-gray-400 md:text-lg">
                  We are not just consultants; we are architects of your future
                  abroad. Our commitment is to provide a transparent, efficient,
                  and personalized journey.
                </p>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-900/50 flex items-center justify-center mt-1">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">
                        Meticulous Process
                      </h4>
                      <p className="text-gray-400">
                        Our detail-oriented approach maximizes your chances of
                        visa approval.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-900/50 flex items-center justify-center mt-1">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">
                        Experienced Team
                      </h4>
                      <p className="text-gray-400">
                        A dedicated team of seasoned professionals at your
                        service.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-900/50 flex items-center justify-center mt-1">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">
                        Full Transparency
                      </h4>
                      <p className="text-gray-400">
                        Stay informed with real-time updates and a clear process
                        overview.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Contact CTA Section */}
        <section id="contact" className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="relative rounded-lg bg-gradient-to-r from-indigo-700 to-purple-600 text-white p-12 text-center overflow-hidden">
              <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] opacity-30"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-bold">
                  Ready to Start Your Journey?
                </h2>
                <p className="mt-2 max-w-xl mx-auto text-indigo-200">
                  Contact us today for a free consultation and let's make your
                  global aspirations a reality.
                </p>
                <div className="mt-8">
                  <Link
                    href="/success-stories"
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors bg-white text-indigo-600 hover:bg-gray-200 h-12 px-10 shadow-lg"
                  >
                    Contact Us Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800/50">
        <div className="container mx-auto py-12 px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-gray-400">
            <div className="space-y-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-2xl font-bold text-white"
              >
                <Plane className="h-7 w-7 text-indigo-400" />
                <span>VisaPath</span>
              </Link>
              <p>Your trusted partner for global education and career goals.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="hover:text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="#testimonials" className="hover:text-white">
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-white">
                    Student Login
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Services</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <p>Student Visas</p>
                </li>
                <li>
                  <p>Work Visas</p>
                </li>
                <li>
                  <p>Tourist Visas</p>
                </li>
                <li>
                  <p>Test Preparation</p>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Contact Us</h3>
              <address className="mt-4 space-y-2 not-italic">
                <p>123 Visa Lane, Migration City, 12345</p>
                <p>
                  <a href="tel:+1234567890" className="hover:text-white">
                    (123) 456-7890
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:info@visapath.com"
                    className="hover:text-white"
                  >
                    info@visapath.com
                  </a>
                </p>
              </address>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-800/50 pt-8 text-center text-gray-500">
            <p>
              &copy; {new Date().getFullYear()} VisaPath. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
