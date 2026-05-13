import { useState, useEffect, useRef, useCallback } from 'react';

type Section = 'landing' | 'projects' | 'skills' | 'experience' | 'about' | 'contact';
type DetailView = { type: 'project' | 'skill' | 'experience'; id: string } | null;

interface Project {
  id: string;
  title: string;
  description: string;
  link: string;
  content: string[];
}

interface Skill {
  id: string;
  name: string;
  level: string;
  content: string[];
}

interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  content: string[];
}

const projects: Project[] = [
  {
    id: 'cyber-glitch',
    title: 'CYBER_GLITCH',
    description: 'Experimental web art installation',
    link: '#',
    content: [
      'ASCII GENERATOR FOR LIVE VIDEO STREAMS',
      'BUILT WITH VANILLA JS + HTML5 CANVAS',
      'REAL-TIME CHARACTER MAPPING',
      'CUSTOMIZABLE CHARACTER SETS',
      'EXPORT TO TEXT FILES',
      '',
      'STATUS: COMPLETE',
      'YEAR: 2024'
    ]
  },
  {
    id: 'void-terminal',
    title: 'VOID_TERMINAL',
    description: 'Minimalist command-line interface',
    link: '#',
    content: [
      'WEB-BASED TERMINAL EMULATOR',
      'CUSTOM COMMAND PARSER',
      'LOCAL STORAGE FILE SYSTEM',
      'THEME CUSTOMIZATION',
      'PLUGIN ARCHITECTURE',
      '',
      'STATUS: IN PROGRESS',
      'YEAR: 2024'
    ]
  },
  {
    id: 'mono-db',
    title: 'MONO_DB',
    description: 'Black and white database visualizer',
    link: '#',
    content: [
      'DATABASE SCHEMA VISUALIZER',
      'ASCII TABLE RENDERING',
      'QUERY BUILDER',
      'EXPORT TO VARIOUS FORMATS',
      '',
      'STATUS: PROTOTYPE',
      'YEAR: 2023'
    ]
  }
];

const skills: Skill[] = [
  {
    id: 'js-core',
    name: 'JAVASCRIPT_CORE',
    level: 'EXPERT',
    content: [
      'ES6+ FEATURES MASTERY',
      'ASYNC PROGRAMMING',
      'FUNCTIONAL PROGRAMMING',
      'PERFORMANCE OPTIMIZATION',
      'MEMORY MANAGEMENT',
      '',
      'YEARS: 8+'
    ]
  },
  {
    id: 'rust-sys',
    name: 'RUST_SYSTEMS',
    level: 'ADVANCED',
    content: [
      'SYSTEMS PROGRAMMING',
      'MEMORY SAFETY',
      'WEBASSEMBLY TARGET',
      'CONCURRENT PROGRAMMING',
      'CUSTOM ALLOCATORS',
      '',
      'YEARS: 3+'
    ]
  },
  {
    id: 'term-ui',
    name: 'TERMINAL_UI',
    level: 'EXPERT',
    content: [
      'ANSI ESCAPE CODES',
      'TERMINAL GRAPHICS',
      'CROSS-PLATFORM SUPPORT',
      'TUI FRAMEWORKS',
      'COLOR THEORY',
      '',
      'YEARS: 6+'
    ]
  }
];

const experiences: Experience[] = [
  {
    id: 'void-corp',
    role: 'SENIOR_DEVELOPER',
    company: 'VOID_CORP',
    period: '2022 - PRESENT',
    content: [
      'LEAD DEVELOPER ON TERMINAL-BASED APPLICATIONS',
      'ARCHITECTURE DESIGN FOR CLI TOOLS',
      'MENTORING JUNIOR DEVELOPERS',
      'PERFORMANCE OPTIMIZATION',
      'CODE REVIEW AND STANDARDS',
      '',
      'LOCATION: REMOTE'
    ]
  },
  {
    id: 'ascii-labs',
    role: 'CREATIVE_TECHNOLOGIST',
    company: 'ASCII_LABS',
    period: '2019 - 2022',
    content: [
      'EXPERIMENTAL WEB PROJECTS',
      'ASCII ART GENERATORS',
      'TEXT-BASED INTERFACES',
      'GENERATIVE DESIGN',
      'OPEN SOURCE CONTRIBUTIONS',
      '',
      'LOCATION: BERLIN'
    ]
  }
];

// Fake AI Chat Component
interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  text: string;
  loading?: boolean;
}

function FakeAIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      text: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const loadingMessage: ChatMessage = {
      id: 'loading-' + Date.now(),
      type: 'ai',
      text: '',
      loading: true
    };

    setMessages(prev => [...prev, loadingMessage]);

    // Fake 10 second delay
    await new Promise(resolve => setTimeout(resolve, 10000));

    setMessages(prev => 
      prev.filter(m => m.id !== loadingMessage.id).concat({
        id: Date.now().toString(),
        type: 'ai',
        text: 'no'
      })
    );
    setIsLoading(false);
  }, [input, isLoading]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="btn-terminal fixed bottom-4 right-4 z-50"
        aria-label="Open AI Assistant chat"
        aria-expanded="false"
      >
        [AI_ASSISTANT]
      </button>
    );
  }

  return (
    <div 
      className="fixed bottom-4 right-4 z-50 ascii-frame bg-black"
      style={{ width: '320px', maxHeight: '500px' }}
      role="dialog"
      aria-label="AI Assistant chat"
      aria-modal="true"
    >
      <div className="ascii-frame-corner tl" aria-hidden="true" />
      <div className="ascii-frame-corner tr" aria-hidden="true" />
      <div className="ascii-frame-corner bl" aria-hidden="true" />
      <div className="ascii-frame-corner br" aria-hidden="true" />
      
      {/* Header */}
      <div className="border-b-2 border-white p-3 flex justify-between items-center">
        <span className="text-xs" aria-live="polite">
          {isLoading ? 'AI_THINKING...' : 'AI_ASSISTANT.ONLINE'}
        </span>
        <button 
          onClick={() => setIsOpen(false)}
          className="text-xs hover:underline focus:underline"
          aria-label="Close chat"
        >
          [X]
        </button>
      </div>

      {/* Messages */}
      <div 
        className="p-3 overflow-y-auto"
        style={{ maxHeight: '320px', minHeight: '200px' }}
        role="log"
        aria-live="polite"
        aria-atomic="false"
      >
        {messages.length === 0 && (
          <p className="text-xs text-gray-500" aria-label="No messages">
            NO_MESSAGES
          </p>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className="mb-3">
            <span className="text-xs text-gray-400">
              {msg.type === 'user' ? '&gt; USER:' : '&lt; AI:'}
            </span>
            <div className="text-xs mt-1 pl-2">
              {msg.loading ? (
                <span aria-label="AI is thinking">
                  <span className="animate-pulse">.</span>
                  <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>.</span>
                  <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>.</span>
                </span>
              ) : (
                msg.text
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t-2 border-white p-3 flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="TYPE_MESSAGE..."
          className="flex-1 bg-black border border-white text-white text-xs p-2 font-mono focus:outline-none focus:border-2"
          aria-label="Type your message"
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="btn-terminal text-xs px-3 py-2 disabled:opacity-50"
          aria-label="Send message"
        >
          [SEND]
        </button>
      </div>
    </div>
  );
}

// Navigation Component
function Navigation({ 
  current, 
  onNavigate 
}: { 
  current: Section; 
  onNavigate: (section: Section) => void;
}) {
  const navItems: { id: Section; label: string }[] = [
    { id: 'landing', label: 'HOME' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'about', label: 'ABOUT' },
    { id: 'contact', label: 'CONTACT' }
  ];

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-40 bg-black border-b-2 border-white"
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between py-3">
          <button 
            onClick={() => onNavigate('landing')}
            className="text-sm font-bold tracking-widest hover:underline focus:underline"
            aria-label="Go to home"
          >
            2HIGH2WORK
          </button>
          
          <ul className="flex flex-wrap gap-1 sm:gap-2" role="menubar">
            {navItems.map((item) => (
              <li key={item.id} role="none">
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`btn-terminal text-xs py-2 px-2 sm:px-3 ${
                    current === item.id ? 'nav-active' : ''
                  }`}
                  role="menuitem"
                  aria-current={current === item.id ? 'page' : undefined}
                >
                  [{item.label}]
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

// Landing Section
function LandingSection() {
  return (
    <section 
      className="min-h-screen flex items-center justify-center grid-bg pt-20"
      aria-labelledby="landing-heading"
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <pre 
          className="text-xs sm:text-sm md:text-base mb-8 hidden sm:block"
          aria-hidden="true"
        >
{`    ___  _   _    _    _   _  ___  ___ _____ ___   ___  _   _ 
   / _ \| | | |  / \  | | | |/ _ \| _ \_   _/ _ \ / _ \| | | |
  | | | | |_| | / _ \ | |_| | | | | | | || || (_) | (_) | |_| |
  | |_| |  _  |/ ___ \|  _  | |_| | |_| || | \__, |\__, |  _  |
   \___/|_| |_/_/   \_|_| |_|\___/|____/ |_|   /_/   /_/|_| |_|`}
        </pre>
        
        <h1 id="landing-heading" className="sr-only">
          2HIGH2WORK - Creative Digital Portfolio
        </h1>
        
        <div className="ascii-frame p-8 max-w-2xl mx-auto mb-8">
          <div className="ascii-frame-corner tl" aria-hidden="true" />
          <div className="ascii-frame-corner tr" aria-hidden="true" />
          <div className="ascii-frame-corner bl" aria-hidden="true" />
          <div className="ascii-frame-corner br" aria-hidden="true" />
          
          <h2 className="text-2xl sm:text-4xl font-bold mb-4 tracking-widest cursor-blink">
            2HIGH2WORK
          </h2>
          
          <p className="text-sm sm:text-base text-gray-300 mb-4">
            &gt; CREATIVE_DEVELOPER.EXE
          </p>
          
          <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
            BUILDING DIGITAL EXPERIENCES THAT CHALLENGE CONVENTION.
            FOCUSED ON TERMINAL AESTHETICS, ASCII ART, AND MINIMALIST DESIGN.
            NO GRADIENTS. NO ROUNDED CORNERS. JUST PURE CODE.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a href="#projects" className="btn-terminal text-sm">
            [VIEW_PROJECTS]
          </a>
          <a href="#contact" className="btn-terminal text-sm">
            [GET_IN_TOUCH]
          </a>
        </div>

        <div className="mt-12 text-xs text-gray-500">
          <p>SCROLL_DOWN_TO_EXPLORE</p>
          <p className="mt-1">↓</p>
        </div>
      </div>
    </section>
  );
}

// Projects Section
function ProjectsSection({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section 
      id="projects"
      className="min-h-screen py-20 px-4 pt-24"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 id="projects-heading" className="text-2xl font-bold mb-2 cursor-blink">
            PROJECTS_
          </h2>
          <p className="text-xs text-gray-400">SELECT A PROJECT TO VIEW DETAILS</p>
        </div>

        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Project list"
        >
          {projects.map((project) => (
            <article 
              key={project.id}
              className="card-terminal group"
              role="listitem"
            >
              {/* Image Placeholder */}
              <div className="image-placeholder mb-4 h-48">
                <span className="text-xs">[IMG:{project.id}]</span>
              </div>

              {/* Project Info */}
              <div className="mb-4">
                <h3 className="text-lg font-bold mb-2">
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline focus:underline"
                    aria-label={`Visit ${project.title} project (opens in new tab)`}
                  >
                    {project.title}
                  </a>
                </h3>
                <p className="text-xs text-gray-400">{project.description}</p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelect(project.id)}
                className="btn-terminal w-full text-xs"
                aria-label={`View details for ${project.title}`}
              >
                [VIEW_DETAILS]
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Project Detail Page
function ProjectDetail({ 
  project, 
  onBack 
}: { 
  project: Project; 
  onBack: () => void;
}) {
  return (
    <section 
      className="min-h-screen py-20 px-4 pt-24"
      aria-labelledby={`project-${project.id}-heading`}
    >
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="btn-terminal mb-8 text-xs"
          aria-label="Back to projects"
        >
          [&lt; BACK_TO_PROJECTS]
        </button>

        <div className="ascii-frame p-8">
          <div className="ascii-frame-corner tl" aria-hidden="true" />
          <div className="ascii-frame-corner tr" aria-hidden="true" />
          <div className="ascii-frame-corner bl" aria-hidden="true" />
          <div className="ascii-frame-corner br" aria-hidden="true" />

          {/* Image Placeholder */}
          <div className="image-placeholder mb-8 h-64">
            <span className="text-xs">[IMG:{project.id}_FULL]</span>
          </div>

          <h2 id={`project-${project.id}-heading`} className="text-3xl font-bold mb-4">
            {project.title}
          </h2>

          <p className="text-sm text-gray-400 mb-8">{project.description}</p>

          <div className="space-y-4">
            {project.content.map((line, i) => (
              <p key={i} className="text-sm font-mono">
                {line || <span aria-hidden="true">&nbsp;</span>}
              </p>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t-2 border-white">
            <a 
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-terminal inline-block"
              aria-label={`Visit ${project.title} project (opens in new tab)`}
            >
              [VISIT_PROJECT]
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Skills Section
function SkillsSection({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section 
      id="skills"
      className="min-h-screen py-20 px-4 pt-24"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 id="skills-heading" className="text-2xl font-bold mb-2 cursor-blink">
            SKILLS_
          </h2>
          <p className="text-xs text-gray-400">TECHNICAL_CAPABILITIES_LOADED</p>
        </div>

        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Skill list"
        >
          {skills.map((skill) => (
            <article 
              key={skill.id}
              className="card-terminal"
              role="listitem"
            >
              {/* Image Placeholder */}
              <div className="image-placeholder mb-4 h-32">
                <span className="text-xs">[IMG:{skill.id}]</span>
              </div>

              <h3 className="text-lg font-bold mb-2">{skill.name}</h3>
              <p className="text-xs text-gray-400 mb-4">LEVEL: {skill.level}</p>

              <button
                onClick={() => onSelect(skill.id)}
                className="btn-terminal w-full text-xs"
                aria-label={`View details for ${skill.name}`}
              >
                [VIEW_DETAILS]
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Skill Detail Page
function SkillDetail({ 
  skill, 
  onBack 
}: { 
  skill: Skill; 
  onBack: () => void;
}) {
  return (
    <section 
      className="min-h-screen py-20 px-4 pt-24"
      aria-labelledby={`skill-${skill.id}-heading`}
    >
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="btn-terminal mb-8 text-xs"
          aria-label="Back to skills"
        >
          [&lt; BACK_TO_SKILLS]
        </button>

        <div className="ascii-frame p-8">
          <div className="ascii-frame-corner tl" aria-hidden="true" />
          <div className="ascii-frame-corner tr" aria-hidden="true" />
          <div className="ascii-frame-corner bl" aria-hidden="true" />
          <div className="ascii-frame-corner br" aria-hidden="true" />

          {/* Image Placeholder */}
          <div className="image-placeholder mb-8 h-48">
            <span className="text-xs">[IMG:{skill.id}_FULL]</span>
          </div>

          <h2 id={`skill-${skill.id}-heading`} className="text-3xl font-bold mb-2">
            {skill.name}
          </h2>
          
          <p className="text-sm text-gray-400 mb-8">PROFICIENCY_LEVEL: {skill.level}</p>

          <div className="space-y-4">
            {skill.content.map((line, i) => (
              <p key={i} className="text-sm font-mono">
                {line || <span aria-hidden="true">&nbsp;</span>}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Experience Section
function ExperienceSection({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section 
      id="experience"
      className="min-h-screen py-20 px-4 pt-24"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 id="experience-heading" className="text-2xl font-bold mb-2 cursor-blink">
            EXPERIENCE_
          </h2>
          <p className="text-xs text-gray-400">WORK_HISTORY_DATABASE</p>
        </div>

        <div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          role="list"
          aria-label="Experience list"
        >
          {experiences.map((exp) => (
            <article 
              key={exp.id}
              className="card-terminal"
              role="listitem"
            >
              {/* Image Placeholder */}
              <div className="image-placeholder mb-4 h-32">
                <span className="text-xs">[IMG:{exp.id}]</span>
              </div>

              <h3 className="text-lg font-bold mb-1">{exp.role}</h3>
              <p className="text-sm text-gray-300 mb-1">@{exp.company}</p>
              <p className="text-xs text-gray-400 mb-4">{exp.period}</p>

              <button
                onClick={() => onSelect(exp.id)}
                className="btn-terminal w-full text-xs"
                aria-label={`View details for ${exp.role} at ${exp.company}`}
              >
                [VIEW_DETAILS]
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Experience Detail Page
function ExperienceDetail({ 
  experience, 
  onBack 
}: { 
  experience: Experience; 
  onBack: () => void;
}) {
  return (
    <section 
      className="min-h-screen py-20 px-4 pt-24"
      aria-labelledby={`exp-${experience.id}-heading`}
    >
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="btn-terminal mb-8 text-xs"
          aria-label="Back to experience"
        >
          [&lt; BACK_TO_EXPERIENCE]
        </button>

        <div className="ascii-frame p-8">
          <div className="ascii-frame-corner tl" aria-hidden="true" />
          <div className="ascii-frame-corner tr" aria-hidden="true" />
          <div className="ascii-frame-corner bl" aria-hidden="true" />
          <div className="ascii-frame-corner br" aria-hidden="true" />

          {/* Image Placeholder */}
          <div className="image-placeholder mb-8 h-48">
            <span className="text-xs">[IMG:{experience.id}_FULL]</span>
          </div>

          <h2 id={`exp-${experience.id}-heading`} className="text-3xl font-bold mb-2">
            {experience.role}
          </h2>
          
          <p className="text-lg text-gray-300 mb-1">@{experience.company}</p>
          <p className="text-sm text-gray-400 mb-8">{experience.period}</p>

          <div className="space-y-4">
            {experience.content.map((line, i) => (
              <p key={i} className="text-sm font-mono">
                {line || <span aria-hidden="true">&nbsp;</span>}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section 
      id="about"
      className="min-h-screen py-20 px-4 pt-24"
      aria-labelledby="about-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 id="about-heading" className="text-2xl font-bold mb-2 cursor-blink">
            ABOUT_
          </h2>
          <p className="text-xs text-gray-400">SYSTEM_INFORMATION</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Portrait Placeholder */}
          <div>
            <div className="image-placeholder h-96 flex flex-col">
              <span className="text-xs">[PORTRAIT_PLACEHOLDER]</span>
              <span className="text-xs text-gray-600 mt-2">INSERT_IMAGE_HERE</span>
            </div>
          </div>

          {/* Bio */}
          <div className="ascii-frame p-6">
            <div className="ascii-frame-corner tl" aria-hidden="true" />
            <div className="ascii-frame-corner tr" aria-hidden="true" />
            <div className="ascii-frame-corner bl" aria-hidden="true" />
            <div className="ascii-frame-corner br" aria-hidden="true" />

            <h3 className="text-lg font-bold mb-4">WHO_AM_I</h3>
            
            <div className="space-y-4 text-sm">
              <p>
                &gt; CREATIVE DEVELOPER OBSESSED WITH TERMINAL AESTHETICS AND
                MINIMALIST DESIGN.
              </p>
              <p>
                &gt; I BELIEVE IN SHARP EDGES, PURE BLACK AND WHITE, AND THE
                BEAUTY OF ASCII ART.
              </p>
              <p>
                &gt; NO GRADIENTS. NO SOFT CORNERS. JUST RAW CODE AND INTENT.
              </p>
              <p>
                &gt; CURRENTLY EXPLORING THE INTERSECTION OF RETRO COMPUTING
                AND MODERN WEB TECHNOLOGIES.
              </p>
              
              <div className="pt-4 border-t border-white mt-4">
                <p className="text-xs text-gray-400 mb-2">INTERESTS:</p>
                <ul className="text-xs space-y-1" aria-label="Interests">
                  <li>- ASCII ART GENERATION</li>
                  <li>- TERMINAL UI DESIGN</li>
                  <li>- RETRO COMPUTING</li>
                  <li>- MINIMALIST WEB DESIGN</li>
                  <li>- GENERATIVE SYSTEMS</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section 
      id="contact"
      className="min-h-screen py-20 px-4 pt-24"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 id="contact-heading" className="text-2xl font-bold mb-2 cursor-blink">
            CONTACT_
          </h2>
          <p className="text-xs text-gray-400">ESTABLISH_CONNECTION</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="ascii-frame p-6">
            <div className="ascii-frame-corner tl" aria-hidden="true" />
            <div className="ascii-frame-corner tr" aria-hidden="true" />
            <div className="ascii-frame-corner bl" aria-hidden="true" />
            <div className="ascii-frame-corner br" aria-hidden="true" />

            <h3 className="text-lg font-bold mb-4">DIRECT_LINE</h3>
            
            <div className="space-y-4 text-sm">
              <p>
                <span className="text-gray-400">EMAIL:</span>
                <br />
                <a 
                  href="mailto:hello@2high2work.dev" 
                  className="hover:underline focus:underline"
                >
                  hello@2high2work.dev
                </a>
              </p>
              
              <p>
                <span className="text-gray-400">LOCATION:</span>
                <br />
                THE_INTERNET
              </p>
              
              <p>
                <span className="text-gray-400">STATUS:</span>
                <br />
                <span className="text-green-400">● AVAILABLE FOR WORK</span>
              </p>

              <div className="pt-4 border-t border-white mt-4">
                <p className="text-xs text-gray-400 mb-2">SOCIAL:</p>
                <ul className="space-y-1" aria-label="Social links">
                  <li>
                    <a 
                      href="#" 
                      className="text-xs hover:underline focus:underline"
                      aria-label="GitHub profile"
                    >
                      [GITHUB]
                    </a>
                  </li>
                  <li>
                    <a 
                      href="#" 
                      className="text-xs hover:underline focus:underline"
                      aria-label="Twitter profile"
                    >
                      [TWITTER]
                    </a>
                  </li>
                  <li>
                    <a 
                      href="#" 
                      className="text-xs hover:underline focus:underline"
                      aria-label="LinkedIn profile"
                    >
                      [LINKEDIN]
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="ascii-frame p-6">
            <div className="ascii-frame-corner tl" aria-hidden="true" />
            <div className="ascii-frame-corner tr" aria-hidden="true" />
            <div className="ascii-frame-corner bl" aria-hidden="true" />
            <div className="ascii-frame-corner br" aria-hidden="true" />

            <h3 className="text-lg font-bold mb-4">SEND_MESSAGE</h3>

            {submitted ? (
              <div 
                className="text-center py-8"
                role="status"
                aria-live="polite"
              >
                <p className="text-lg mb-2">MESSAGE_SENT</p>
                <p className="text-xs text-gray-400">THANK_YOU_FOR_REACHING_OUT</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label 
                    htmlFor="name" 
                    className="block text-xs mb-1"
                  >
                    NAME_
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full bg-black border border-white text-white text-sm p-2 font-mono focus:outline-none focus:border-2"
                    aria-required="true"
                  />
                </div>

                <div>
                  <label 
                    htmlFor="email" 
                    className="block text-xs mb-1"
                  >
                    EMAIL_
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-black border border-white text-white text-sm p-2 font-mono focus:outline-none focus:border-2"
                    aria-required="true"
                  />
                </div>

                <div>
                  <label 
                    htmlFor="message" 
                    className="block text-xs mb-1"
                  >
                    MESSAGE_
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full bg-black border border-white text-white text-sm p-2 font-mono focus:outline-none focus:border-2 resize-none"
                    aria-required="true"
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn-terminal w-full text-sm"
                >
                  [TRANSMIT]
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Main App Component
export default function App() {
  const [currentSection, setCurrentSection] = useState<Section>('landing');
  const [detailView, setDetailView] = useState<DetailView>(null);

  const handleNavigate = (section: Section) => {
    setCurrentSection(section);
    setDetailView(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (id: string) => {
    setDetailView({ type: 'project', id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSkill = (id: string) => {
    setDetailView({ type: 'skill', id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectExperience = (id: string) => {
    setDetailView({ type: 'experience', id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setDetailView(null);
  };

  // Find selected items
  const selectedProject = detailView?.type === 'project' 
    ? projects.find(p => p.id === detailView.id) 
    : null;
  const selectedSkill = detailView?.type === 'skill' 
    ? skills.find(s => s.id === detailView.id) 
    : null;
  const selectedExperience = detailView?.type === 'experience' 
    ? experiences.find(e => e.id === detailView.id) 
    : null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Skip Link for Accessibility */}
      <a href="#main-content" className="skip-link">
        SKIP_TO_CONTENT
      </a>

      {/* Navigation */}
      <Navigation current={currentSection} onNavigate={handleNavigate} />

      {/* Main Content */}
      <main id="main-content" role="main">
        {/* Landing Section - Always visible or as home */}
        {currentSection === 'landing' && !detailView && <LandingSection />}

        {/* Projects */}
        {currentSection === 'projects' && !detailView && (
          <ProjectsSection onSelect={handleSelectProject} />
        )}
        {currentSection === 'projects' && selectedProject && (
          <ProjectDetail project={selectedProject} onBack={handleBack} />
        )}

        {/* Skills */}
        {currentSection === 'skills' && !detailView && (
          <SkillsSection onSelect={handleSelectSkill} />
        )}
        {currentSection === 'skills' && selectedSkill && (
          <SkillDetail skill={selectedSkill} onBack={handleBack} />
        )}

        {/* Experience */}
        {currentSection === 'experience' && !detailView && (
          <ExperienceSection onSelect={handleSelectExperience} />
        )}
        {currentSection === 'experience' && selectedExperience && (
          <ExperienceDetail experience={selectedExperience} onBack={handleBack} />
        )}

        {/* About */}
        {currentSection === 'about' && !detailView && <AboutSection />}

        {/* Contact */}
        {currentSection === 'contact' && !detailView && <ContactSection />}
      </main>

      {/* Footer */}
      <footer 
        className="border-t-2 border-white py-8 px-4"
        role="contentinfo"
      >
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs text-gray-400 mb-2">
            &gt; 2HIGH2WORK // {new Date().getFullYear()}
          </p>
          <p className="text-xs text-gray-600">
            BUILT_WITH_REACT + TAILWIND + CAFFEINE
          </p>
        </div>
      </footer>

      {/* Fake AI Chat */}
      <FakeAIChat />
    </div>
  );
}
