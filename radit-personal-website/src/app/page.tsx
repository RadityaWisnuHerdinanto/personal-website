import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Image
              src="/IMG_3857-removebg-preview.png"
              alt="Foto Profil"
              width={192}
              height={192}
              className="w-48 h-48 mx-auto mb-6 rounded-full object-cover shadow-xl border-4 border-blue-500 dark:border-blue-400"
              priority
            />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
            Raditya
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-300 mb-6">
            Software Developer
          </h2>
          
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12">
            Passionate about building elegant solutions to complex problems. 
            Specialized in full-stack development with modern web technologies.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#skills"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View Skills
            </a>
            <a
              href="#contact"
              className="px-8 py-3 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 border-2 border-blue-600 dark:border-blue-400 rounded-full font-semibold hover:bg-blue-50 dark:hover:bg-slate-700 transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-white dark:bg-slate-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-800 dark:text-slate-100">
            Technical Skills
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="p-6 bg-slate-50 dark:bg-slate-900 rounded-xl hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400"
              >
                <h3 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">
                  {skill.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-800 dark:text-slate-100">
            What I Do
          </h2>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="p-8 bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-blue-600 dark:border-blue-400"
              >
                <h3 className="text-2xl font-bold mb-3 text-slate-800 dark:text-slate-100">
                  {exp.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white dark:bg-slate-800 transition-colors duration-300">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-slate-800 dark:text-slate-100">
            Let's Connect
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            I'm always open to discussing new projects, creative ideas, or opportunities.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:radityawisnu071@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-full font-semibold transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              Email
            </a>
            
            <a
              href="https://github.com/RadityaWisnuHerdinanto"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-700 text-white rounded-full font-semibold transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </a>
            
            <a
              href="https://www.linkedin.com/in/raditya-wisnu-809285395/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white rounded-full font-semibold transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700">
        <p>© 2025 Raditya. Built with Next.js & Tailwind CSS</p>
      </footer>
    </div>
  );
}

const skills = [
  {
    title: "Frontend Development",
    description: "React, Next.js, Vue.js, TypeScript, Tailwind CSS"
  },
  {
    title: "Backend Development",
    description: "Node.js, Express, PostgreSQL, MongoDB"
  },
  {
    title: "Mobile Development",
    description: "React Native, Expo, Cross-platform apps"
  },
  {
    title: "DevOps & Tools",
    description: "Git, Docker, CI/CD, AWS"
  },
  {
    title: "UI/UX Design",
    description: "Figma, Responsive Design, User Experience"
  },
  {
    title: "Performance",
    description: "Optimization, Best Practices, Clean Code"
  }
];

const experiences = [
  {
    title: "Full-Stack Web Development",
    description: "Building modern, responsive web applications with cutting-edge technologies. Focus on performance, scalability, and user experience.",
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"]
  },
  {
    title: "Mobile App Development",
    description: "Creating cross-platform mobile applications that deliver native-like performance and user experience.",
    technologies: ["React Native", "Expo", "TypeScript", "REST APIs"]
  },
  {
    title: "API Development & Integration",
    description: "Designing and implementing RESTful APIs with robust authentication, data validation, and comprehensive documentation.",
    technologies: ["Express", "JWT", "Sequelize", "MongoDB"]
  }
];

