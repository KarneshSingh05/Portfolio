import { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  Code,
  Server,
  Database,
  Palette,
  ChevronDown,
  Menu,
  X,
  Award,
  Calendar,
  Building,
} from "lucide-react";

import "./App.css";

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "experience",
        "education",
        "contact",
      ];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const skills = {
    frontend: [
      "JavaScript",
      "HTML/CSS",
      "React",
      "Bootstrap",
      "Tailwind CSS",
      "Daisy UI",
    ],
    backend: ["Node.js", "Express.js"],
    database: ["MongoDB", "Mongoose"],
    tools: ["VS Code", "Git", "MS Office"],
  };

  const projects = [
    {
      title: "Moon Alignment Webpage",
      description:
        "A responsive Moon Alignment Webpage System with dynamic CRUD operations, built with vanilla JavaScript for seamless user experience across all devices.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://moon-alignment-webpage.vercel.app",
      features: [
        "Responsive Design",
        "CRUD Operations",
        "Dynamic UI",
        "Cross-device Compatibility",
      ],
    },
    {
      title: "Product Information Dashboard",
      description:
        "Modern React.js application featuring state management, API integration, and optimized routing with lazy loading for enhanced performance.",
      tech: ["HTML", "CSS", "JavaScript", "React"],
      link: "https://product-fit-react-seven.vercel.app/",
      features: [
        "React Hooks",
        "API Integration",
        "Routing",
        "Performance Optimization",
      ],
    },
    {
      title: "Frontend Mentor Challenges",
      description:
        "Collection of frontend challenges demonstrating proficiency in modern web development. Achieved 150+ points showcasing consistent skill development.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://www.frontendmentor.io/profile/KarneshSingh05",
      features: [
        "Multiple Projects",
        "150+ Points",
        "Responsive Design",
        "Clean Code",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-slate-900/95 backdrop-blur-sm shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              KS
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                "Home",
                "About",
                "Skills",
                "Projects",
                "Experience",
                "Education",
                "Contact",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`transition-all duration-300 hover:text-cyan-400 ${
                    activeSection === item.toLowerCase()
                      ? "text-cyan-400"
                      : "text-gray-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 w-full bg-slate-900/95 backdrop-blur-sm">
              <div className="flex flex-col space-y-4 p-6">
                {[
                  "Home",
                  "About",
                  "Skills",
                  "Projects",
                  "Experience",
                  "Education",
                  "Contact",
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-left hover:text-cyan-400 transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6 pt-16"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 p-1">
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                <span className="text-4xl font-bold">KS</span>
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Karnesh Singh
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mb-8 font-light">
            Aspiring MERN Stack Developer
          </h2>

          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Passionate full-stack developer with hands-on experience in modern
            web technologies. Building responsive, user-centric applications
            with the MERN stack.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <a
              href="mailto:karnesh526@gmail.com"
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <Mail size={20} />
              Get In Touch
            </a>
            <a
              href="https://github.com/KarneshSingh05"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-gray-500 hover:border-cyan-400 hover:bg-cyan-400/10 px-6 py-3 rounded-full transition-all duration-300"
            >
              <Github size={20} />
              View Work
            </a>
          </div>

          <button
            onClick={() => scrollToSection("about")}
            className="animate-bounce text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a dedicated MERN stack developer currently training at
                CII-MCM Trust Multi Skills Training Institute. With a strong
                foundation in both frontend and backend technologies, I create
                seamless web experiences that combine beautiful design with
                robust functionality.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed">
                My journey began with a Bachelor's in Arts, but my passion for
                technology led me to pursue full-stack development. I thrive on
                solving complex problems and building applications that make a
                real difference in users' lives.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin size={20} className="text-cyan-400" />
                  V.P.O Dodhamb,Dharamshala, Himachal Pradesh
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Phone size={20} className="text-cyan-400" />
                  +91 8219662776
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-800/50 p-6 rounded-2xl backdrop-blur-sm border border-slate-700">
                <Code className="text-cyan-400 mb-4" size={40} />
                <h3 className="text-xl font-semibold mb-2">Frontend Expert</h3>
                <p className="text-gray-400">
                  Creating responsive, interactive user interfaces
                </p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl backdrop-blur-sm border border-slate-700">
                <Server className="text-purple-400 mb-4" size={40} />
                <h3 className="text-xl font-semibold mb-2">
                  Backend Development
                </h3>
                <p className="text-gray-400">
                  Building robust server-side applications
                </p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl backdrop-blur-sm border border-slate-700">
                <Database className="text-green-400 mb-4" size={40} />
                <h3 className="text-xl font-semibold mb-2">Database Design</h3>
                <p className="text-gray-400">
                  Efficient data modeling and management
                </p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl backdrop-blur-sm border border-slate-700">
                <Palette className="text-pink-400 mb-4" size={40} />
                <h3 className="text-xl font-semibold mb-2">UI/UX Focus</h3>
                <p className="text-gray-400">User-centered design approach</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
              <div className="text-cyan-400 mb-4">
                <Code size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Frontend</h3>
              <div className="space-y-2">
                {skills.frontend.map((skill) => (
                  <div
                    key={skill}
                    className="bg-slate-700/50 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-purple-400/50 transition-all duration-300">
              <div className="text-purple-400 mb-4">
                <Server size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Backend</h3>
              <div className="space-y-2">
                {skills.backend.map((skill) => (
                  <div
                    key={skill}
                    className="bg-slate-700/50 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-green-400/50 transition-all duration-300">
              <div className="text-green-400 mb-4">
                <Database size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Database</h3>
              <div className="space-y-2">
                {skills.database.map((skill) => (
                  <div
                    key={skill}
                    className="bg-slate-700/50 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-pink-400/50 transition-all duration-300">
              <div className="text-pink-400 mb-4">
                <Palette size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-4">Tools</h3>
              <div className="space-y-2">
                {skills.tools.map((skill) => (
                  <div
                    key={skill}
                    className="bg-slate-700/50 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-slate-800/50 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden"
              >
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-300 mb-2">
                      Key Features:
                    </h4>
                    <div className="grid grid-cols-2 gap-1">
                      {project.features.map((feature, i) => (
                        <div key={i} className="text-xs text-gray-400">
                          • {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-slate-700/50 px-2 py-1 rounded text-xs text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors group"
                  >
                    <span>View Project</span>
                    <ExternalLink
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Experience
          </h2>

          <div className="space-y-12">
            <div className="relative pl-8 border-l-2 border-cyan-400/30">
              <div className="absolute -left-2 top-0 w-4 h-4 bg-cyan-400 rounded-full"></div>
              <div className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <h3 className="text-2xl font-semibold">Trainee</h3>
                  <span className="text-cyan-400 text-sm">
                    Jan 2024 - Aug 2025
                  </span>
                </div>
                <p className="text-purple-400 font-medium mb-4">
                  CII-MCM Trust Multi Skills Training Institute
                </p>
                <div className="space-y-2 text-gray-400">
                  <p>
                    • Hands-on experience in full-stack development using modern
                    technologies
                  </p>
                  <p>
                    • Developed multiple projects using HTML, CSS, JavaScript,
                    React, Node.js, Express.js, and MongoDB
                  </p>
                  <p>
                    • Built responsive user interfaces and robust backend
                    systems showcasing comprehensive development skills
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Education
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-cyan-400/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">
                  MERN Stack Development
                </h3>
              </div>
              <p className="text-purple-400 font-medium mb-2">
                CII-MCM Trust Multi Skills Training Institute
              </p>
              <p className="text-gray-400 text-sm mb-4">
                2024-2025 • Ghanyara Khas, Dharamshala
              </p>
              <p className="text-gray-300">
                Comprehensive training in full-stack web development with
                hands-on project experience
              </p>
            </div>

            <div className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-purple-400/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Building className="text-purple-400" size={24} />
                <h3 className="text-xl font-semibold">Bachelor of Arts</h3>
              </div>
            </div>

            <div className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-pink-400/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-pink-400" size={24} />
                <h3 className="text-xl font-semibold">12th Grade</h3>
              </div>
              <p className="text-pink-400 font-medium mb-2">
                Vinayak Senior Secondary School
              </p>
              <p className="text-gray-400 text-sm mb-4">
                2019-2020 • Dharamshala, Himachal Pradesh
              </p>
              <p className="text-gray-300">
                Strong academic foundation with focus on analytical skills
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Let's Work Together
          </h2>

          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            I'm always interested in new opportunities and exciting projects.
            Let's discuss how we can bring your ideas to life!
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <a
              href="mailto:karnesh526@gmail.com"
              className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 group"
            >
              <Mail
                className="text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform"
                size={40}
              />
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <p className="text-gray-400">karnesh526@gmail.com</p>
            </a>

            <a
              href="https://www.linkedin.com/in/karneshsingh05/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-purple-400/50 transition-all duration-300 group"
            >
              <Linkedin
                className="text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform"
                size={40}
              />
              <h3 className="text-lg font-semibold mb-2">LinkedIn</h3>
              <p className="text-gray-400">Connect with me</p>
            </a>

            <a
              href="https://github.com/KarneshSingh05"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700 hover:border-pink-400/50 transition-all duration-300 group"
            >
              <Github
                className="text-pink-400 mx-auto mb-4 group-hover:scale-110 transition-transform"
                size={40}
              />
              <h3 className="text-lg font-semibold mb-2">GitHub</h3>
              <p className="text-gray-400">View my code</p>
            </a>
          </div>

          <a
            href="mailto:karnesh526@gmail.com"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            <Mail size={20} />
            Start a Conversation
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-700">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 Karnesh Singh. Built with React & Tailwind CSS. Made with ❤️
            in Himachal Pradesh
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
