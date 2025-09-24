"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "services" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 text-gray-900 font-sans flex flex-col">
      
      {/* Navbar */}
      <header className="bg-gradient-to-r from-blue-700 to-cyan-600 shadow-lg fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-10 p-5 text-lg font-semibold">
          {["home", "about", "services", "contact"].map((p) => (
            <button
              key={p}
              onClick={() => setActivePage(p as any)}
              className={`${
                activePage === p ? "text-white border-b-2 border-white" : "text-cyan-200"
              } hover:text-white transition-colors duration-300`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-28 px-8">
        
        {/* Home Page */}
        {activePage === "home" && (
          <section className="max-w-5xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
              Abdul Rehman – Digital Solutions
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Building clean, responsive and scalable websites with modern technologies.
            </p>
            <img
              src="/bhatti.jpg"
              alt="Professional workspace"
              className="mx-auto rounded-2xl shadow-2xl w-[300px] h-[350px] object-cover border-4 border-blue-500 hover:scale-105 hover:shadow-cyan-500/50 transition"
            />
            <button className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white px-8 py-3 rounded-lg shadow hover:scale-105 transition">
              🌐 Explore More
            </button>
          </section>
        )}

        {/* About Page */}
        {activePage === "about" && (
          <section className="max-w-4xl mx-auto space-y-6 text-center">
            <h2 className="text-4xl font-bold text-blue-700">About Abdul Rehman</h2>
            <p className="text-gray-700 leading-relaxed">
              Abdul Rehman is a professional developer focused on building enterprise-grade websites.
            </p>
            <p className="text-gray-700 leading-relaxed">
              His expertise includes Next.js, TypeScript, and Tailwind CSS with a passion for modern UI/UX.
            </p>
          </section>
        )}

        {/* Services Page */}
        {activePage === "services" && (
          <section className="max-w-5xl mx-auto text-center space-y-10">
            <h2 className="text-4xl font-bold text-blue-700">Our Services</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: "🌐", title: "Web Development", desc: "High-quality websites built for performance and scalability." },
                { icon: "📱", title: "Responsive Design", desc: "Mobile-first layouts for all devices and screens." },
                { icon: "⚡", title: "Fast Performance", desc: "Optimized apps with SEO and lightning speed." },
              ].map((service, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition"
                >
                  <div className="text-5xl">{service.icon}</div>
                  <h3 className="text-xl font-bold text-blue-600 mt-4">{service.title}</h3>
                  <p className="mt-3 text-gray-600">{service.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact Page */}
        {activePage === "contact" && (
          <section className="max-w-3xl mx-auto space-y-6 text-center">
            <h2 className="text-4xl font-bold text-blue-700">Contact Us</h2>
            <p className="text-gray-700">Get in touch with us for professional solutions.</p>
            <form className="mt-6 space-y-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg"/>
              <input type="email" placeholder="Your Email" className="w-full p-3 border rounded-lg"/>
              <textarea placeholder="Your Message" className="w-full p-3 border rounded-lg"></textarea>
              <button className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white px-8 py-3 rounded-lg shadow hover:scale-105 transition">
                📩 Send Message
              </button>
            </form>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-700 to-cyan-600 text-cyan-100 text-center py-6 text-sm">
        © {new Date().getFullYear()} Abdul Rehman | All Rights Reserved.
      </footer>
    </div>
  )
}

export default Page
