
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { 
  Menu, X, Mail, Phone, MapPin, Github, ArrowRight, 
  GraduationCap, Award, Code2, Database, Layout, 
  Layers, ExternalLink, ShieldCheck, Send, CheckCircle,
  UserCircle2, CheckCircle2
} from 'lucide-react';

// --- TYPES ---
interface Education {
  degree: string;
  institution: string;
  percentage: string;
  year: string;
}

interface Project {
  title: string;
  description: string;
  technologies: string[];
  link: string;
}

interface Certification {
  name: string;
  provider: string;
}

interface SkillGroup {
  category: string;
  skills: string[];
}

// --- CONSTANTS ---
const PERSONAL_INFO = {
  name: "Mahadharsini R",
  title: "Computer Science Undergraduate",
  email: "mahadharsini78@gmail.com",
  phone: "+91 6369348350",
  github: "https://github.com/mahadharsini78-byte",
  address: "34/A, Maramanai street, VettaikaranPudur.",
  objective: "I seek challenging opportunities where I can fully use my skills for the success of the organization.",
  languages: ["English", "Tamil"],
  birthDate: "12-01-2006"
};

const EDUCATION_DATA: Education[] = [
  {
    degree: "BSC Computer Science",
    institution: "Nallamuthu Gounder Mahalingam College (Bharathiyar University)",
    percentage: "71%",
    year: "2026 (Pursuing)"
  },
  {
    degree: "Higher Secondary (HSC)",
    institution: "Government Higher Secondary School, Vettaikaranpudur",
    percentage: "73.5%",
    year: "2023"
  },
  {
    degree: "SSLC",
    institution: "Government Higher Secondary School, Vettaikaranpudur",
    percentage: "100%",
    year: "2021"
  }
];

const SKILLS_DATA: SkillGroup[] = [
  {
    category: "Programming Languages",
    skills: ["Python", "C", "C++", "PHP"]
  },
  {
    category: "Web & Design",
    skills: ["HTML", "Web Designing", "Visual Presentation"]
  },
  {
    category: "Database Management",
    skills: ["SQL", "MySQL", "RDBMS"]
  },
  {
    category: "Tools",
    skills: ["MS Excel", "MS Word", "MS PowerPoint", "Power BI"]
  }
];

const PROJECTS_DATA: Project[] = [
  {
    title: "ServiceFlare – Unified Customer Service Platform",
    description: "Developed a web platform to streamline multiple customer services into one seamless interface for improved accessibility and user experience.",
    technologies: ["HTML", "Google Sites"],
    link: "https://sites.google.com/view/world-helper/home"
  }
];

const CERTIFICATIONS_DATA: Certification[] = [
  { name: "Python", provider: "IIT SpokenTutorial" },
  { name: "HTML", provider: "IIT SpokenTutorial" },
  { name: "Cloud Based Optimization", provider: "Value Added Course" },
  { name: "Visual Presentation in POWER BI", provider: "Value Added Course" },
  { name: "Python for Data Science", provider: "NPTEL" }
];

const AFFILIATIONS = [
  "Member of AMSM (Arutchelver Manavar Sindhanai Mandram)",
  "Placement Co-Ordinator",
  "Class Representative"
];

const SOFT_SKILLS = [
  "Verbal & Written communication",
  "Ability potential to perform a task",
  "Collaborating with others towards shared goals",
  "Managing challenging situations"
];

// --- UTILITIES ---
const scrollToId = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

// --- COMPONENTS ---

const SectionHeader: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="mb-12">
    <h2 className="text-3xl font-bold text-slate-800 relative inline-block">
      {title}
      <div className="absolute -bottom-2 left-0 w-12 h-1 bg-indigo-600 rounded-full"></div>
    </h2>
    {subtitle && <p className="mt-4 text-slate-600 max-w-2xl">{subtitle}</p>}
  </div>
);

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToId(href.replace('#', ''));
    setIsMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="text-xl font-bold tracking-tight text-indigo-700">
            MAHADHARSINI.R
          </a>
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
                {link.name}
              </a>
            ))}
          </div>
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6 text-indigo-600" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        <div className={`md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl transition-all duration-300 ${isMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
          <div className="flex flex-col p-6">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-slate-700 font-semibold py-3 px-4 hover:bg-indigo-50 rounded-xl">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>
      {isMenuOpen && <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[55] md:hidden" onClick={() => setIsMenuOpen(false)} />}
    </>
  );
};

const Hero: React.FC = () => (
  <section id="home" className="pt-40 pb-20 px-6 bg-gradient-to-br from-indigo-50 via-white to-blue-50">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div className="order-2 md:order-1 animate-fade-in">
        <span className="inline-block px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold mb-6">Available for Opportunities</span>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">{PERSONAL_INFO.name}</span>
        </h1>
        <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">{PERSONAL_INFO.objective}</p>
        <div className="flex flex-wrap gap-4 mb-8">
          <button onClick={() => scrollToId('contact')} className="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center gap-2">
            Get in touch <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => scrollToId('projects')} className="px-8 py-3 bg-white text-indigo-600 border border-indigo-100 rounded-xl hover:bg-indigo-50 transition-all">
            View My Work
          </button>
        </div>
        <div className="flex flex-col space-y-6">
          <div className="flex items-center gap-4">
            {[
              { icon: <Mail className="w-5 h-5"/>, href: `mailto:${PERSONAL_INFO.email}`, title: "Email" },
              { icon: <Phone className="w-5 h-5"/>, href: `tel:${PERSONAL_INFO.phone}`, title: "Call" },
              { icon: <Github className="w-5 h-5"/>, href: PERSONAL_INFO.github, title: "GitHub" }
            ].map((social, i) => (
              <a key={i} href={social.href} target={social.title === "GitHub" ? "_blank" : undefined} className="w-12 h-12 flex items-center justify-center bg-white border border-slate-100 text-indigo-600 rounded-full shadow-sm hover:bg-indigo-600 hover:text-white transition-all">
                {social.icon}
              </a>
            ))}
            <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>
            <div className="flex items-center text-slate-500 text-sm font-medium">
              <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
              {PERSONAL_INFO.address}
            </div>
          </div>
        </div>
      </div>
      <div className="order-1 md:order-2 flex justify-center animate-fade-in" style={{animationDelay: '0.2s'}}>
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-600 rounded-full blur-3xl opacity-10 animate-pulse"></div>
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-white shadow-2xl overflow-hidden bg-slate-200">
            <img src={`https://picsum.photos/seed/mahadharsini/400/400`} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-4 -right-4 glass-card p-4 rounded-2xl shadow-xl animate-bounce">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg text-white font-bold text-xl">71%</div>
              <div className="text-xs text-slate-500 font-medium">Current B.Sc<br/>Grade Average</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const About: React.FC = () => (
  <section id="about" className="py-20 px-6 scroll-mt-24">
    <div className="max-w-7xl mx-auto">
      <SectionHeader title="About Me" subtitle="Passionate Computer Science student with a focus on web development and problem-solving." />
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="glass-card p-8 rounded-3xl shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <UserCircle2 className="text-indigo-600" /> Personal Information
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Full Name", val: PERSONAL_INFO.name },
                { label: "DOB", val: PERSONAL_INFO.birthDate },
                { label: "Languages", val: PERSONAL_INFO.languages.join(', ') },
                { label: "Status", val: "Student" }
              ].map((item, i) => (
                <div key={i}>
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold block mb-1">{item.label}</label>
                  <p className="text-slate-700 font-medium">{item.val}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl">
            <h3 className="text-xl font-bold mb-6">Roles & Affiliations</h3>
            <ul className="space-y-4">
              {AFFILIATIONS.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-200 mt-1 flex-shrink-0" />
                  <span className="text-indigo-50">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-8">
          <h3 className="text-xl font-bold mb-6">Professional Strengths</h3>
          <div className="space-y-4">
            {SOFT_SKILLS.map((skill, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 hover:border-indigo-200 transition-colors shadow-sm">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">{i + 1}</div>
                <p className="text-slate-600 font-medium">{skill}</p>
              </div>
            ))}
          </div>
          <div className="p-8 rounded-3xl border border-dashed border-slate-300">
            <p className="italic text-slate-500 text-center text-lg">"I assure you that I would work sincerely for the betterment of the company."</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const EducationComp: React.FC = () => (
  <section id="education" className="py-20 px-6 bg-slate-50 scroll-mt-24">
    <div className="max-w-7xl mx-auto">
      <SectionHeader title="Education" subtitle="My academic journey and qualifications." />
      <div className="grid md:grid-cols-3 gap-8">
        {EDUCATION_DATA.map((edu, i) => (
          <div key={i} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-3xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <div className="relative flex flex-col h-full bg-white p-8 rounded-3xl border border-slate-100 shadow-sm transition-transform group-hover:-translate-y-2">
              <div className="bg-indigo-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-indigo-600">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full mb-4 w-fit">{edu.year}</span>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{edu.degree}</h3>
              <p className="text-slate-500 text-sm mb-6">{edu.institution}</p>
              <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2"><Award className="w-4 h-4 text-amber-500" /><span className="font-bold text-slate-800">{edu.percentage}</span></div>
                <span className="text-xs text-slate-400">Score</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SkillsComp: React.FC = () => (
  <section id="skills" className="py-20 px-6 scroll-mt-24">
    <div className="max-w-7xl mx-auto">
      <SectionHeader title="Technical Proficiency" subtitle="My toolkit of programming languages and professional software." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SKILLS_DATA.map((group, i) => (
          <div key={i} className="glass-card p-6 rounded-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-600 text-white p-2 rounded-xl">
                {group.category.includes('Programming') ? <Code2 className="w-5 h-5"/> : group.category.includes('Database') ? <Database className="w-5 h-5"/> : <Layout className="w-5 h-5"/>}
              </div>
              <h3 className="font-bold text-slate-800 text-sm">{group.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, si) => (
                <span key={si} className="px-3 py-1.5 bg-slate-100 text-slate-600 text-sm font-medium rounded-lg hover:bg-indigo-600 hover:text-white transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ProjectsComp: React.FC = () => (
  <section id="projects" className="py-20 px-6 bg-slate-900 text-white scroll-mt-24">
    <div className="max-w-7xl mx-auto">
      <SectionHeader title="Featured Projects" subtitle="Real-world applications I've built." />
      <div className="grid grid-cols-1 gap-12">
        {PROJECTS_DATA.map((proj, i) => (
          <div key={i} className="flex flex-col lg:flex-row bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden border border-white/20">
            <div className="lg:w-1/2 h-64 lg:h-auto overflow-hidden">
              <img src={`https://picsum.photos/seed/${proj.title}/800/600`} alt={proj.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
            </div>
            <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4 text-indigo-300">
                <Layers className="w-5 h-5" /><span className="text-sm font-bold uppercase tracking-widest">Web Platform</span>
              </div>
              <h3 className="text-3xl font-bold mb-4">{proj.title}</h3>
              <p className="text-indigo-100 text-lg mb-8">{proj.description}</p>
              <div className="flex flex-wrap gap-3 mb-10">
                {proj.technologies.map((t, ti) => <span key={ti} className="px-3 py-1 bg-white/10 rounded-lg text-sm border border-white/10">{t}</span>)}
              </div>
              <a href={proj.link} target="_blank" rel="noopener noreferrer" className="w-fit px-8 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-indigo-50 transition-all flex items-center gap-2">
                Launch Project <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CertificationsComp: React.FC = () => (
  <section id="certifications" className="py-20 px-6 scroll-mt-24">
    <div className="max-w-7xl mx-auto">
      <SectionHeader title="Certifications" subtitle="Technical validations and courses." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATIONS_DATA.map((cert, i) => (
          <div key={i} className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-start gap-4">
              <div className="bg-amber-50 text-amber-600 p-3 rounded-2xl group-hover:bg-amber-100 transition-colors"><Award className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">{cert.name}</h3>
                <p className="text-sm text-slate-500 flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> {cert.provider}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ContactComp: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => { setIsLoading(false); setIsSubmitted(true); }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-slate-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Contact Me" subtitle="Let's build something amazing together." />
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl">
              <h3 className="text-xl font-bold mb-8">Quick Contact</h3>
              <div className="space-y-6">
                {[
                  { icon: <Mail/>, label: "Email", val: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
                  { icon: <Phone/>, label: "Phone", val: PERSONAL_INFO.phone, href: `tel:${PERSONAL_INFO.phone}` },
                  { icon: <MapPin/>, label: "Location", val: PERSONAL_INFO.address }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">{item.icon}</div>
                    <div><p className="text-indigo-200 text-xs font-bold uppercase">{item.label}</p><p className="font-medium text-sm sm:text-base">{item.val}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm flex items-center min-h-[400px]">
            {isSubmitted ? (
              <div className="w-full text-center py-12 animate-fade-in">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                <h3 className="text-3xl font-bold mb-2">Message Sent!</h3>
                <p className="text-slate-500">I'll get back to you shortly.</p>
                <button onClick={() => setIsSubmitted(false)} className="mt-8 text-indigo-600 font-bold underline">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <input required type="text" placeholder="Name" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                  <input required type="email" placeholder="Email" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <textarea required rows={5} placeholder="Your Message" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none" />
                <button type="submit" disabled={isLoading} className="px-10 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-100">
                  {isLoading ? "Sending..." : "Send Message"} <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => (
  <footer className="py-12 bg-white border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div>
        <h2 className="text-2xl font-bold text-indigo-700 mb-2">MAHADHARSINI.R</h2>
        <p className="text-slate-500 max-w-sm">Building digital experiences with modern technology.</p>
      </div>
      <div className="flex gap-8 items-center">
        <a href="#about" onClick={(e) => { e.preventDefault(); scrollToId('about'); }} className="text-slate-600 hover:text-indigo-600 font-medium">About</a>
        <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToId('projects'); }} className="text-slate-600 hover:text-indigo-600 font-medium">Projects</a>
        <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-indigo-600"><Github className="w-5 h-5"/></a>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => (
  <div className="min-h-screen">
    <Navbar />
    <main>
      <Hero />
      <About />
      <EducationComp />
      <SkillsComp />
      <ProjectsComp />
      <CertificationsComp />
      <ContactComp />
    </main>
    <Footer />
  </div>
);

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<React.StrictMode><App /></React.StrictMode>);
