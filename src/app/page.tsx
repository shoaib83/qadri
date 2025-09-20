 "use client";
import { useState } from "react";

export default function HomePage() {
  const [theme, setTheme] = useState<"light" | "dark" | "blue">("light");

  // theme classes
  const themeClasses = {
    light: {
      bg: "bg-gray-100",
      text: "text-black",
      card: "bg-white hover:bg-blue-50",
      nav: "bg-white",
      footer: "bg-gray-200",
    },
    dark: {
      bg: "bg-gray-900",
      text: "text-white",
      card: "bg-gray-800 hover:bg-gray-700",
      nav: "bg-gray-800",
      footer: "bg-gray-950",
    },
    blue: {
      bg: "bg-blue-100",
      text: "text-blue-900",
      card: "bg-blue-200 hover:bg-blue-300",
      nav: "bg-blue-300",
      footer: "bg-blue-400",
    },
  };

  return (
    <div
      className={`min-h-screen ${themeClasses[theme].bg} ${themeClasses[theme].text} transition-all duration-500`}
    >
      {/* Navbar */}
      <header className={`${themeClasses[theme].nav} shadow-md`}>
        <nav className="flex justify-between items-center max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold tracking-wide">
            Shoaib Hassan – AI Specialist
          </h1>
          <div className="flex gap-3">
            <button
              onClick={() => setTheme("light")}
              className={`px-4 py-2 rounded ${
                theme === "light"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300 text-black"
              }`}
            >
              Light
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`px-4 py-2 rounded ${
                theme === "dark"
                  ? "bg-yellow-500 text-black"
                  : "bg-gray-600 text-white"
              }`}
            >
              Dark
            </button>
            <button
              onClick={() => setTheme("blue")}
              className={`px-4 py-2 rounded ${
                theme === "blue"
                  ? "bg-blue-700 text-white"
                  : "bg-blue-400 text-black"
              }`}
            >
              BlueOcean
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto text-center py-16 px-6">
        <h2 className="text-5xl font-extrabold mb-6">
          Welcome to the Future of AI
        </h2>
        <p className="text-lg max-w-3xl mx-auto leading-relaxed">
          Artificial Intelligence is not just technology—it’s a revolution.
          Explore innovations in chatbots, automation, robotics, and intelligent
          systems that redefine the way we live and work.
        </p>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "Chatbots",
            desc: "Conversational systems that transform customer support.",
          },
          {
            title: "Machine Learning",
            desc: "Self-learning algorithms shaping industries.",
          },
          {
            title: "Computer Vision",
            desc: "Smart systems that analyze and interpret images.",
          },
          {
            title: "Robotics",
            desc: "Automation with AI precision and intelligence.",
          },
          {
            title: "AI Ethics",
            desc: "Building AI responsibly and transparently.",
          },
          {
            title: "Deep Learning",
            desc: "Neural networks unlocking hidden patterns in data.",
          },
        ].map((card, i) => (
          <div
            key={i}
            className={`p-6 rounded-2xl shadow-md transition-all duration-300 ${themeClasses[theme].card}`}
          >
            <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
            <p className="text-sm opacity-80">{card.desc}</p>
          </div>
        ))}
      </section>

      {/* About Section */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="max-w-3xl mx-auto text-lg leading-relaxed">
            I am Shoaib Hassan, a passionate Artificial Intelligence researcher
            and frontend developer. My journey is about merging human creativity
            with the power of machine learning to create solutions that improve
            lives. From intelligent chatbots to advanced automation, my focus is
            on building future-ready applications.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-6">Contact Me</h2>
          <form className="grid gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-lg border focus:outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-lg border focus:outline-none"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full p-4 rounded-lg border focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${themeClasses[theme].footer} mt-12 py-6 text-center`}>
        <p className="opacity-80">
          © {new Date().getFullYear()} Shoaib Hassan | AI Portfolio
        </p>
      </footer>
    </div>
  );
}
