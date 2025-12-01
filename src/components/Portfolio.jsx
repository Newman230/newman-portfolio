import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, Phone, MapPin, ExternalLink, Github, Linkedin, Award, Code, Users, Briefcase, Calendar, Star, ArrowRight, Menu, X } from 'lucide-react';

const Portfolio = () => {
  const [activeRole, setActiveRole] = useState('fullstack');
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const roles = {
    fullstack: {
      title: 'Full Stack Developer',
      icon: <Code className="w-6 h-6" />,
      description: 'Modern web & mobile applications',
      color: 'bg-slate-800',
      skills: ['React.js', 'Kony', 'VoltMX', 'API Integration'],
      projects: ['Customer Banking Apps', 'Healthcare Systems', 'Entertainment Platforms']
    },
    kony: {
      title: 'Solution Architect',
      icon: <Award className="w-6 h-6" />,
      description: 'AWS Certified Solution Architect',
      color: 'bg-indigo-900',
      skills: ['Digital Transformation', 'Secure and Scalable Systems', 'Legacy Modernization', 'Performance Optimization'],
      projects: ['6+ Banking Applications', 'ADCB Customer Portal', 'Internal Banking Tools']
    },
    techlead: {
      title: 'Technical Lead',
      icon: <Users className="w-6 h-6" />,
      description: 'No-Code/Low-Code platform expert',
      color: 'bg-purple-900',
      skills: ['Power Apps', 'Team Leadership', 'Project Management', 'Strategic Planning'],
      projects: ['Banking Solutions', 'Healthcare Applications', 'HR Management Systems']
    }
  };

  const stats = [
    { number: '7+', label: 'Years Experience' },
    { number: '10+', label: 'Banking Apps' },
    { number: '8  +', label: 'Cross-Domain Projects' },
    { number: '93%', label: 'Kony/ VoltMX Certification' }
  ];

  const experience = [
    {
      company: 'HMC (via Novel Corp)',
      role: 'Mobility Lead',
      period: 'June 2025 - Present',
      location: 'Doha, Qatar',
      current: true,
      achievements: [
        'Leading mobile and low-code engineering initiatives for internal enterprise applications.',
        'Architecting scalable components, strengthening app security & stability.',
        'Driving automation, DevOps adoption, and modern engineering practices.',
      ]
    },
    {
      company: 'ADCB (via Dicetek)',
      role: 'Senior Software Engineer',
      period: 'Sep 2021 - Jun 2025',
      location: 'Abu Dhabi, UAE',
      achievements: [
        'Led end-to-end delivery of 6+ banking applications (mobile, web & micro-apps) for ADCB, serving both customers and internal staff, driving enhanced performance, scalability, and adoption.',
        'Spearheaded VoltMX → React modernization strategy, improving user experience, reducing load times, and enhancing maintainability across multiple applications.',
        'Designed and delivered enterprise-grade features including transfers, bill payments, HR services, IPO workflows, and service requests, ensuring secure and compliant operations.',
        'Developed secure, scalable workflows aligned with OWASP standards and banking compliance, minimizing operational and security risks.',
        'Optimized APIs, backend services, and CI/CD pipelines (Azure DevOps) to improve system reliability, accelerate releases, and reduce deployment errors by 40%.',
        'Integrated critical enterprise SDKs (UAE PASS, EFR, Dynatrace) and coordinated cross-functional teams including business stakeholders, QA, architects, and vendors to ensure timely delivery of high-impact solutions.',
      ]
    },
    {
      company: 'L&T Infotech',
      role: 'Specialist Software Engineer',
      period: 'Dec 2020 - Sep 2021',
      location: 'Chennai, India',
      achievements: [
        'Mentored junior developers, boosting team productivity and project delivery efficiency.',
        'Built scalable prototypes to demonstrate product vision and validate technical feasibility.',
        'Collaborated with cross-functional teams and stakeholders to drive product innovation and align solutions with business goals.',

      ]
    },
    {
      company: 'Nesh Technologies',
      role: 'Software Engineer',
      period: 'May 2018 - Dec 2020',
      location: 'Chennai, India',
      achievements: [
        'Spearheaded 4+ applications across Healthcare, Entertainment, and HR domains, driving end-to-end delivery and high-quality outcomes.',
        'Designed and developed scalable mobile and web applications, ensuring performance, maintainability, and cross-platform compatibility.'
      ]
    }
  ];

  const certifications = [
    { name: 'PMP® - Project Management Professional', issuer: 'PMI', year: '2025' },
    { name: 'AWS Certified Solutions Architect Associate', issuer: 'Amazon Web Services', year: '2025' },
    { name: 'VoltMX/Temenos Infinity Certified', issuer: 'Temenos', year: '2019', score: '93rd percentile' },
    { name: 'IBM Generative AI for Product Management', issuer: 'IBM', year: '2025' },
    { name: 'IBM Generative AI for Software Development', issuer: 'IBM', year: '2025' }
  ];

  const AnimatedCounter = ({ target, label }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      const timer = setTimeout(() => {
        if (count < parseInt(target)) {
          setCount(count + 1);
        }
      }, 50);
      return () => clearTimeout(timer);
    }, [count, target]);

    return (
      <div className="text-center">
        <div className="text-3xl font-bold text-white mb-2">
          {target.includes('+') ? `${count}+` : target.includes('%') ? `${count}%` : count}
        </div>
        <div className="text-indigo-200 text-sm">{label}</div>
      </div>
    );
  };

  const RoleCard = ({ roleKey, role, isActive, onClick }) => (
    <div
      onClick={() => onClick(roleKey)}
      className={`p-6 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${isActive
        ? `${role.color} text-white shadow-lg scale-105`
        : 'bg-white text-gray-800 hover:bg-gray-50 shadow-md'
        }`}
    >
      <div className="flex items-center mb-3">
        {role.icon}
        <h3 className="ml-3 text-lg font-semibold">{role.title}</h3>
      </div>
      <p className={`text-sm ${isActive ? 'text-white/90' : 'text-gray-600'}`}>
        {role.description}
      </p>
      {isActive && (
        <div className="mt-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {role.skills.map((skill, idx) => (
              <span key={idx} className="px-2 py-1 bg-white/20 rounded-full text-xs">
                {skill}
              </span>
            ))}
          </div>
          <div className="text-sm">
            <strong>Key Projects:</strong>
            <ul className="list-disc list-inside mt-1 text-white/90">
              {role.projects.map((project, idx) => (
                <li key={idx} className="text-xs">{project}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );

  const ExperienceCard = ({ exp, index }) => (
    <div className={`mb-8 flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
      <div className={`bg-white rounded-lg shadow-lg p-6 w-full md:w-96 transform transition-all duration-300 hover:scale-105 ${exp.current ? 'ring-2 ring-indigo-500' : ''
        }`}>
        {exp.current && (
          <div className="inline-block bg-green-500 text-white text-xs px-2 py-1 rounded-full mb-2">
            Current Position
          </div>
        )}
        <h3 className="text-xl font-bold text-gray-800">{exp.role}</h3>
        <div className="text-indigo-600 font-semibold">{exp.company}</div>
        <div className="text-gray-500 text-sm flex items-center mt-1">
          <Calendar className="w-4 h-4 mr-1" />
          {exp.period}
        </div>
        <div className="text-gray-500 text-sm flex items-center">
          <MapPin className="w-4 h-4 mr-1" />
          {exp.location}
        </div>
        <ul className="mt-3 space-y-1">
          {exp.achievements.map((achievement, idx) => (
            <li key={idx} className="text-gray-600 text-sm flex items-start">
              <Star className="w-3 h-3 mt-1 mr-2 text-yellow-500 flex-shrink-0" />
              {achievement}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
        }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className={`text-2xl font-bold transition-colors duration-300 ${scrollY > 50 ? 'text-gray-800' : 'text-white'
              }`}>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Experience', 'Roles', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`transition-colors duration-300 hover:text-indigo-400 ${scrollY > 50 ? 'text-gray-600 hover:text-indigo-600' : 'text-white/90'
                    }`}
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden transition-colors duration-300 ${scrollY > 50 ? 'text-gray-800' : 'text-white'
                }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white/95 backdrop-blur-sm shadow-lg rounded-lg mt-2 p-4">
              {['Home', 'About', 'Experience', 'Roles', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block py-2 text-gray-600 hover:text-indigo-600 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800"></div>
        <div className="absolute inset-0 bg-black/20"></div> */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-indigo-900 to-purple-800"></div>
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Newman Fernando
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            PMP® Certified Tech Professional | Bridging Technology & Project Management
          </p>

          {/* Role Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.entries(roles).map(([key, role]) => (
              <div key={key} className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 flex items-center">
                {role.icon}
                <span className="ml-2 font-semibold">{role.title}</span>
              </div>
            ))}
          </div>

          {/* Animated Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <AnimatedCounter key={index} target={stat.number} label={stat.label} />
            ))}
          </div>

          <a
            href="#about"
            className="inline-flex items-center bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Explore My Work
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <ChevronDown className="w-8 h-8 text-white animate-bounce" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
            <div className="w-24 h-1 bg-indigo-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Professional Summary
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                PMP®-certified Technical Leader & Solution Architect with 7+ years of experience driving digital transformation and delivering scalable web and mobile solutions. Expertise in low-code/no-code platforms, AI-driven applications, and cloud technologies (AWS/Azure). Skilled in solution design, technical governance, and end-to-end delivery, with a proven ability to align business requirements with secure, efficient, and innovative architectures.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                My unique combination of technical expertise and project management skills enables
                me to deliver business-focused solutions across banking, healthcare, and enterprise domains.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Mail className="w-5 h-5 mr-3 text-indigo-500" />
                  newmanfdo230@gmail.com
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-5 h-5 mr-3 text-indigo-500" />
                  +974-72195419
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-3 text-indigo-500" />
                  Doha, Qatar
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Core Competencies
              </h3>
              <div className="space-y-4">
                {[
                  { skill: 'VoltMX (Kony) / Temenos Infinity', level: 95 },
                  { skill: 'Project Management', level: 90 },
                  { skill: 'Power Apps (Low-Code)', level: 90 },
                  { skill: 'React.js/JavaScript', level: 85 },
                  { skill: 'Mobile Development', level: 85 },
                  { skill: 'Azure DevOps & CI/CD', level: 80 },
                  { skill: 'AWS Cloud', level: 80 }
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-700 font-medium">{item.skill}</span>
                      <span className="text-indigo-600 font-semibold">{item.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${item.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Experience Timeline</h2>
            <div className="w-24 h-1 bg-indigo-500 mx-auto"></div>
          </div>

          <div className="relative">
            {/* Timeline Line - only visible on large screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-indigo-200"></div>

            {/* Mobile/Tablet: Single column layout */}
            <div className="lg:hidden space-y-8">
              {experience.map((exp, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6 transform transition-all duration-300 hover:scale-105 relative">
                  {/* Mobile timeline indicator */}
                  <div className="absolute -left-3 top-6 w-6 h-6 bg-indigo-500 rounded-full border-4 border-white shadow-lg"></div>

                  {exp.current && (
                    <div className="inline-block bg-green-500 text-white text-xs px-2 py-1 rounded-full mb-2">
                      Current Position
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-gray-800">{exp.role}</h3>
                  <div className="text-indigo-600 font-semibold">{exp.company}</div>
                  <div className="text-gray-500 text-sm flex items-center mt-1">
                    <Calendar className="w-4 h-4 mr-1" />
                    {exp.period}
                  </div>
                  <div className="text-gray-500 text-sm flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {exp.location}
                  </div>
                  <ul className="mt-3 space-y-1">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-start">
                        <Star className="w-3 h-3 mt-1 mr-2 text-yellow-500 flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Desktop: Alternating layout with proper spacing */}
            <div className="hidden lg:block relative">
              <div className="space-y-0">
                {experience.map((exp, index) => (
                  <ExperienceCard key={index} exp={exp} index={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Roles Showcase */}
      <section id="roles" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">My Three Professional Roles</h2>
            <div className="w-24 h-1 bg-indigo-500 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore my expertise across three specialized roles. Click on each role to discover
              my skills, projects, and achievements in that area.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(roles).map(([key, role]) => (
              <RoleCard
                key={key}
                roleKey={key}
                role={role}
                isActive={activeRole === key}
                onClick={setActiveRole}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Certifications</h2>
            <div className="w-24 h-1 bg-indigo-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                <Award className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
                <h3 className="font-bold text-gray-800 mb-2">{cert.name}</h3>
                <p className="text-gray-600 text-sm mb-1">{cert.issuer}</p>
                <p className="text-indigo-600 text-sm font-semibold">{cert.year}</p>
                {cert.score && (
                  <p className="text-green-600 text-xs font-semibold mt-1">{cert.score}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      {/* <section id="contact" className="py-20 bg-gradient-to-br from-indigo-600 to-purple-600"> */}
      <section id="contact" className="py-20 bg-gradient-to-br from-slate-800 via-indigo-900 to-purple-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Let's Work Together</h2>
          <p className="text-indigo-100 mb-8 text-lg">
            Ready to bring your next project to life? Let's discuss how my expertise
            can help achieve your goals.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a
              href="mailto:newmanfdo230@gmail.com"
              className="flex items-center bg-white text-indigo-600 px-6 py-3 rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              <Mail className="w-5 h-5 mr-2" />
              Email Me
            </a>
            <a
              href="tel:+97472195419"
              className="flex items-center bg-white/20 text-white border-2 border-white px-6 py-3 rounded-full hover:bg-white hover:text-indigo-600 transition-colors duration-200"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Me
            </a>
          </div>

          <div className="text-white/80">
            <p className="mb-2">📍 Currently based in Doha, Qatar</p>
            <p>Available for remote work and relocation</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 Newman Fernando. All rights reserved.</p>
          <p className="text-gray-400 mt-2">
            Built with React.js | PMP® Certified Full Stack Developer
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;