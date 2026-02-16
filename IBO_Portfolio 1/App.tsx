
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Download, 
  Linkedin, 
  Github, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Cpu, 
  Languages, 
  Send,
  Menu,
  X,
  MessageSquare,
  Bot,
  Sparkles,
  Building2,
  ArrowRight,
  CheckCheck,
  TrendingUp,
  Database
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// --- Custom Modern Assistant Logo Component ---

const ModernAILogo = ({ className = "w-8 h-8", glow = false }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    {glow && (
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-blue-500 blur-xl rounded-full"
      />
    )}
    <svg viewBox="0 0 100 100" className="relative z-10 w-full h-full fill-none">
      <motion.circle 
        cx="50" cy="50" r="45" 
        stroke="currentColor" strokeWidth="2" strokeDasharray="10 5"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.circle 
        cx="50" cy="50" r="35" 
        stroke="currentColor" strokeWidth="4"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.path 
        d="M50 30 L50 70 M30 50 L70 50" 
        stroke="currentColor" strokeWidth="6" strokeLinecap="round"
        animate={{ scale: [0.8, 1.1, 0.8], rotate: [0, 90, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <circle cx="50" cy="50" r="8" fill="currentColor" />
    </svg>
  </div>
);

// --- Constants & Data Synchronized ---

const EXPERIENCES = [
  {
    role: "Contrôleur de Gestion",
    company: "Groupe Limagrain \"J&B\"",
    logo: "https://media.licdn.com/dms/image/v2/D4E0BAQE3-BEi6plkSw/company-logo_200_200/company-logo_200_200/0/1737723092601/jacquet_brossard_logo?e=2147483647&v=beta&t=PGwhs0OIhy8pQxlNgExji0Y8A4sF7MhDzl5X7d8rwmk",
    period: "Mars 2023 - Poste actuel",
    description: "Pilotage financier et opérationnel stratégique au sein du groupe.",
    highlights: [
      "Clôture du CA et toute la descente tarifaire",
      "Réconciliation et fiabilisation du CA entre la comptabilité-la facturation-la BI",
      "Gestion des conditions commerciales (Polco-Condico)",
      "Analyses EVA (prix-volume-mix)",
      "Process Budgétaire & Re+Forecast du CA (élaboration et suivi)",
      "Key-user BI (création/analyse des demandes d’évolution BI)",
      "Calcul des marges et analyse de la rentabilité",
      "OPEX Marketing et Commerce (Budget & Forecast)",
      "Négociation (EGALIM 3)",
      "Suivi et analyses des indicateurs logistiques",
      "Analyses ADHOC"
    ]
  },
  {
    role: "Contrôleur de Gestion (C.app)",
    company: "WS Audiology",
    logo: "https://audiologie-demain.com/galleries/53032/xl/(c)WSA-6566.jpg",
    period: "Sept 2021 - Oct 2022",
    description: "Support à l'optimisation du reporting et de la performance financière globale.",
    highlights: [
      "Clôture comptable (Revenu)",
      "Calcul des provisions : (RFA-AAE-FREIGHT- CCA-FNP...)",
      "Construction du budget et des prévisions",
      "Le suivi des objectifs / analyses ADHOC",
      "Analyse de la performance (price-volume-mix effect)",
      "Support aux commerciaux dans leurs analyses & suivi (client-produit-secteur)",
      "Conception et maintenance des rapports/Dashboards Power BI",
      "Consolidation et Màj des BDD ACCESS & SQL"
    ]
  },
  {
    role: "Contrôleur de Gestion (C.app)",
    company: "Supamonks (start-up)",
    logo: "https://www.movinmotion.com/wp-content/uploads/2017/05/supamonks-studio-10_35182188-2.jpg",
    period: "Sept 2020 - Sept 2021",
    description: "Contrôle de gestion opérationnel en environnement start-up créative.",
    highlights: [
      "La comptabilité analytique / par projet",
      "La réconciliation entre la paie et les missions effectuées (mode projet)",
      "Le développement d'une application JS éditrice des CDDU en liaison avec la CC",
      "La construction budgétaire (par structure / par projet)",
      "L'analyse des écarts vs BUD & FCT",
      "La consolidation des revenus (projets réalisés)"
    ]
  }
];

const SKILLS = [
  { category: "Expertises Outils", tools: ["Excel / VBA", "LN INFOR (M3)", "POWER BI - DAX", "SQL / WorkBench", "IBM - Cognos", "Pigment (mise en place)"] },
  { category: "Expertises Métier", tools: ["Analyses EVA", "Pilotage Budgétaire", "Management Performance", "Fiabilisation données", "Animation opérationnels"] },
  { category: "Innovation & IA", tools: ["Vibe Coding", "IA Studio / Gemini API", "N8N Automation", "Prompt Engineering"] }
];

const EDUCATION = [
  {
    degree: "Master BAC+5",
    major: "Contrôle de gestion et Audit organisationnel",
    school: "IAE-UVSQ Université Paris-Saclay",
    period: "2020 - 2022 (2 ans)"
  },
  {
    degree: "Licence BAC+3",
    major: "Finance Bancaire",
    school: "ESC - École Supérieure de Commerce de Tunis",
    period: "2016 - 2019"
  }
];

const CERTIFICATIONS = [
  { 
    name: "Data Analytics for SQL", 
    issuer: "Université de Californie Davis", 
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/f3/The_University_of_California_Davis.svg" 
  },
  { 
    name: "Professionnel SCRUM Master 1", 
    issuer: "SCRUM Org", 
    logo: "https://www.skills4all.com/wp-content/uploads/2021/10/scrum-master-formation-logo.png" 
  }
];

// --- Sub-components ---

const BackgroundDecorations = () => (
  <div className="fixed inset-0 -z-20 pointer-events-none overflow-hidden">
    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    <div className="absolute left-10 top-0 w-px h-full bg-slate-100 hidden xl:block" />
    <div className="absolute right-10 top-0 w-px h-full bg-slate-100 hidden xl:block" />
    <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-50 rounded-full blur-[120px] opacity-50" />
    <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-slate-100 rounded-full blur-[150px] opacity-40" />
  </div>
);

const SideElements = () => (
  <>
    <div className="fixed left-4 bottom-20 z-50 hidden xl:flex flex-col items-center gap-10">
      <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-slate-300 -rotate-90 origin-center whitespace-nowrap">Explorez mon univers</p>
      <div className="w-px h-24 bg-slate-200 relative overflow-hidden">
        <motion.div animate={{ y: [0, 96, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 left-0 w-full h-1/3 bg-blue-600" />
      </div>
    </div>
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col items-center gap-8">
      <motion.a whileHover={{ x: -5, color: '#2563eb' }} href="https://www.linkedin.com/in/issam-ben-othmen/" target="_blank" className="text-slate-300 transition-all"><Linkedin size={22} /></motion.a>
      <motion.a whileHover={{ x: -5, color: '#000000' }} href="#" className="text-slate-300 transition-all"><Github size={22} /></motion.a>
      <div className="w-px h-12 bg-slate-200" />
      <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-slate-300 rotate-90 origin-center whitespace-nowrap">Restons connectés</p>
    </div>
  </>
);

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string; status?: 'sending' | 'sent' }[]>([
    { role: 'bot', text: "Bonjour, je suis l'assistant digital d'ISSAM BEN OTHMEN. Comment puis-je vous aider ?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(scrollToBottom, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg, status: 'sent' }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({ parts: [{ text: `${m.role === 'user' ? 'Utilisateur' : 'Assistant'}: ${m.text}` }] })), { parts: [{ text: `Utilisateur: ${userMsg}` }] }],
        config: { 
          systemInstruction: "Tu es l'assistant digital d'ISSAM BEN OTHMEN. Issam est Contrôleur de Gestion expert BI. Réponds avec élégance et professionnalisme. Si l'utilisateur pose une question sur son parcours, utilise les informations détaillées du site (Jacquet Brossard, WS Audiology, Supamonks)." 
        },
      });
      setMessages(prev => [...prev, { role: 'bot', text: response.text || "Désolé, je rencontre une petite difficulté technique." }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'bot', text: "Désolé, la connexion avec mon cerveau digital est momentanément coupée." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-[340px] md:w-[420px] h-[600px] bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
          >
            <div className="bg-slate-900 p-8 text-white flex justify-between items-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full -mr-16 -mt-16 blur-2xl" />
              <div className="flex items-center gap-5 relative z-10">
                <div className="relative">
                   <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                     <ModernAILogo className="w-8 h-8 text-white" />
                   </div>
                   <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-slate-900 rounded-full" 
                   />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400 mb-1">Intelligence Assistant</p>
                  <p className="text-sm text-slate-100 font-serif italic">Issam Digital Concierge</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors relative z-10"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/50">
              {messages.map((m, i) => (
                <motion.div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-5 rounded-2xl text-sm leading-relaxed shadow-sm ${m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'}`}>{m.text}</div>
                  {m.role === 'user' && <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Remis <CheckCheck size={12} className="text-blue-500" /></div>}
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex flex-col gap-2">
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 w-16 flex gap-1">
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                  </div>
                  <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest ml-1">Analyse des données...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-6 bg-white border-t border-slate-100 flex gap-4">
              <input 
                type="text" 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                onKeyPress={(e) => e.key === 'Enter' && handleSend()} 
                placeholder="Posez votre question..." 
                className="flex-1 px-6 py-4 bg-slate-100 rounded-2xl outline-none text-base border border-transparent focus:border-blue-600/30 transition-all" 
              />
              <button 
                onClick={handleSend} 
                disabled={!input.trim() || isLoading} 
                className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center disabled:bg-slate-300 hover:bg-blue-600 transition-colors shadow-lg shadow-slate-900/10"
              >
                <Send size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.05, y: -5 }} 
        whileTap={{ scale: 0.95 }} 
        onClick={() => setIsOpen(!isOpen)} 
        className="relative w-24 h-24 bg-slate-900 text-white rounded-[2rem] flex items-center justify-center shadow-2xl hover:bg-slate-800 transition-all overflow-hidden group"
      >
        <AnimatePresence mode='wait'>
          {isOpen ? (
            <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.2 }}>
              <X size={36} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} transition={{ duration: 0.3 }}>
              <ModernAILogo className="w-12 h-12" glow={true} />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && (
          <div className="absolute top-6 right-6 w-3 h-3 bg-blue-500 rounded-full">
            <motion.div 
              animate={{ scale: [1, 2.5], opacity: [1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-blue-500 rounded-full"
            />
          </div>
        )}
      </motion.button>
    </div>
  );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="mb-14 relative">
    <motion.p initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-blue-600 font-bold uppercase tracking-[0.4em] text-xs mb-5">{subtitle}</motion.p>
    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-5xl md:text-6xl font-serif font-bold text-slate-900 tracking-tight">
      {title.includes('&') ? <>{title.split('&')[0]}<span className="font-serif italic text-blue-600 mx-2">&</span>{title.split('&')[1]}</> : title}
    </motion.h2>
  </div>
);

// --- Main App ---

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <BackgroundDecorations />
      <SideElements />
      <ChatBot />

      <nav className={`fixed top-0 left-0 w-full z-[80] transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl py-6 border-b border-slate-100 shadow-sm' : 'bg-transparent py-14'}`}>
        <div className="max-w-7xl mx-auto px-10 md:px-16 flex justify-between items-center">
          <a href="#" className="text-2xl md:text-3xl font-serif font-bold tracking-tight uppercase">ISSAM BEN OTHMEN<span className="text-blue-600">.</span></a>
          <div className="hidden md:flex gap-12 items-center">
            <div className="flex gap-10">
              {['Expériences', 'Compétences', 'Formation', 'Contact'].map(link => (
                <a key={link} href={`#${link.toLowerCase().replace('é', 'e')}`} className="text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">{link}</a>
              ))}
            </div>
            <div className="w-px h-5 bg-slate-200" />
            <div className="flex items-center gap-8">
              <motion.a whileHover={{ scale: 1.2, color: '#2563eb' }} href="https://www.linkedin.com/in/issam-ben-othmen/" target="_blank" className="text-slate-400"><Linkedin size={24} /></motion.a>
              <motion.a whileHover={{ scale: 1.2, color: '#000000' }} href="#" className="text-slate-400"><Github size={24} /></motion.a>
            </div>
          </div>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X size={32} /> : <Menu size={32} />}</button>
        </div>
      </nav>

      <AnimatePresence>{isMenuOpen && <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed inset-0 bg-white z-[90] flex flex-col p-12 pt-40 gap-12"><button className="absolute top-12 right-10" onClick={() => setIsMenuOpen(false)}><X size={40}/></button>{['Expériences', 'Compétences', 'Formation', 'Contact'].map(link => (<a key={link} href={`#${link.toLowerCase().replace('é', 'e')}`} onClick={() => setIsMenuOpen(false)} className="text-6xl font-serif font-bold tracking-tighter">{link}</a>))}</motion.div>}</AnimatePresence>

      <section id="apropos" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-10 md:px-16 w-full flex flex-col-reverse lg:grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex flex-wrap items-center gap-5 mb-10">
              <span className="inline-block px-6 py-3 bg-blue-50 text-blue-600 text-sm font-bold rounded-full tracking-widest uppercase shadow-sm">Expert Contrôle de Gestion & Data BI</span>
              <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-full border border-slate-100 shadow-sm">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Recherche Active</span>
              </div>
            </div>
            <h1 className="text-6xl md:text-7xl lg:text-[8rem] font-serif font-bold leading-[0.85] mb-12 tracking-tighter text-slate-900">ISSAM <br /><span className="text-blue-600 italic">BEN OTHMEN</span></h1>
            <p className="text-xl text-slate-500 font-light mb-14 max-w-2xl leading-relaxed">De l'analyse de données brutes à la prise de décision stratégique, j'accompagne les entreprises dans la maîtrise de leur performance. Passionné par l'innovation et les solutions BI, je transforme la complexité des chiffres en clarté opérationnelle.</p>
            <div className="flex flex-wrap gap-6 md:gap-8">
              <motion.a whileHover={{ scale: 1.05, y: -5, boxShadow: "0 25px 50px rgba(59,130,246,0.15)" }} whileTap={{ scale: 0.95 }} href="#contact" className="px-10 py-6 md:px-12 md:py-7 bg-slate-900 text-white font-bold rounded-2xl flex items-center gap-5 text-sm uppercase tracking-widest shadow-xl transition-all cursor-pointer z-10">Parlons de vos projets <ArrowRight size={20} /></motion.a>
              <motion.a whileHover={{ scale: 1.05, y: -5, backgroundColor: '#f8fafc' }} whileTap={{ scale: 0.95 }} href="./cv.pdf" download="Issam_Ben_Othmen_CV.pdf" className="px-10 py-6 md:px-12 md:py-7 border border-slate-200 text-slate-600 font-bold rounded-2xl flex items-center gap-5 text-sm uppercase tracking-widest transition-all">Télécharger mon cv <Download size={20} /></motion.a>
            </div>

          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="relative w-full max-w-[420px] lg:max-w-[500px] mx-auto lg:ml-auto">
            <div className="relative aspect-[4/5] group">
              <div className="absolute inset-8 border-2 border-white/40 rounded-[5rem] rotate-3 group-hover:rotate-0 transition-transform duration-1000 z-10 backdrop-blur-md" />
              <div className="absolute -inset-2 bg-gradient-to-br from-blue-600/20 to-transparent rounded-[5.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="absolute inset-0 bg-slate-200 rounded-[5rem] overflow-hidden shadow-2xl transition-all duration-1000 group-hover:scale-[1.02] border border-white/50 relative z-20">
                <img src="./public/profile.jpg" alt="ISSAM BEN OTHMEN" className="w-full h-full object-cover" onError={(e) => {
                  // Fallback if local image is not found yet
                  e.currentTarget.src = "https://raw.githubusercontent.com/Ibo-finance/issam-portfolio/main/profile_issam.jpg";
                }} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="experiences" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-10 md:px-16">
          <SectionHeader title="Expériences & Entreprises" subtitle="Mon Parcours" />
          <div className="space-y-12">
            {EXPERIENCES.map((exp, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group p-12 md:p-16 border border-slate-100 rounded-[4rem] bg-white transition-all duration-700 hover:shadow-2xl hover:shadow-slate-100">
                <div className="grid lg:grid-cols-[1.1fr_2fr] gap-16">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-8 mb-10">
                      <div className="w-24 h-24 bg-slate-50 rounded-2xl flex items-center justify-center p-4 shadow-sm border border-slate-100 flex-shrink-0 overflow-hidden"><img src={exp.logo} alt={exp.company} className="w-full h-full object-contain" /></div>
                      <div>
                        <p className="text-xs font-bold text-blue-600 mb-2 uppercase tracking-[0.2em]">{exp.period}</p>
                        <h3 className="text-3xl font-serif font-bold tracking-tight text-slate-900">{exp.company}</h3>
                      </div>
                    </div>
                    <p className="text-2xl font-serif italic text-slate-700 mb-6">{exp.role}</p>
                    <p className="text-slate-900 text-xl font-bold leading-relaxed mb-8">{exp.description}</p>
                  </div>
                  <div className="space-y-5">
                    {exp.highlights.map((h, j) => (
                      <div key={j} className="flex items-start gap-6 group/item">
                        <div className="mt-2.5 w-2.5 h-2.5 bg-blue-600/30 rounded-full flex-shrink-0 group-hover/item:bg-blue-600 transition-all border border-blue-600" />
                        <p className="text-lg text-slate-700 leading-relaxed font-normal group-hover/item:text-slate-950 group-hover/item:font-bold transition-all font-aptos tracking-wide">{h}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="competences" className="py-32 bg-slate-50/40 relative">
        <div className="max-w-7xl mx-auto px-10 md:px-16">
          <SectionHeader title="Compétences & Outils" subtitle="Mon Expertise" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SKILLS.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -15 }} viewport={{ once: true }} className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                  {s.category.includes('Outils') ? <Database size={28} /> : s.category.includes('IA') ? <Sparkles size={28} /> : <TrendingUp size={28} />}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-8 text-slate-900">{s.category}</h3>
                <div className="flex flex-col gap-4">
                  {s.tools.map(tool => (
                    <span key={tool} className="text-base font-semibold text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-4">
                      <div className="w-2 h-2 bg-slate-100 rounded-full group-hover:bg-blue-100" />
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="formation" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-10 md:px-16">
          <SectionHeader title="Éducation & Langues" subtitle="Mon Cursus" />
          <div className="space-y-16">
            <div className="grid md:grid-cols-2 gap-12">
              {EDUCATION.map((edu, i) => (
                <motion.div key={i} whileHover={{ y: -10 }} className="bg-slate-50 p-14 rounded-[4rem] border border-slate-100 transition-all flex flex-col hover:bg-white hover:shadow-2xl">
                  <div className="flex justify-between items-start mb-10">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm"><GraduationCap size={32} /></div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-4 py-2 rounded-full">{edu.period}</span>
                  </div>
                  <h3 className="text-3xl font-serif font-bold mb-4 text-slate-900">{edu.degree}</h3>
                  <p className="text-xl text-slate-500 mb-10 flex-grow font-light">{edu.major}</p>
                  <div className="flex items-center gap-5 pt-8 border-t border-slate-200"><div className="w-3 h-3 bg-blue-600 rounded-full" /><span className="text-lg font-bold text-slate-900 tracking-tight">{edu.school}</span></div>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-stretch">
              <div className="flex flex-col gap-10 h-full">
                {CERTIFICATIONS.map((cert, i) => (
                  <motion.div key={i} whileHover={{ x: 15 }} className="flex items-center gap-10 p-12 bg-white border border-slate-100 rounded-[3.5rem] shadow-sm hover:shadow-xl hover:border-blue-50 transition-all flex-1">
                    <div className="w-24 h-24 bg-slate-50 rounded-2xl flex items-center justify-center p-5"><img src={cert.logo} alt={cert.issuer} className="w-full h-full object-contain" /></div>
                    <div><h4 className="text-2xl font-serif font-bold text-slate-900 mb-2">{cert.name}</h4><p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em]">{cert.issuer}</p></div>
                  </motion.div>
                ))}
              </div>

              <div className="p-16 md:p-20 bg-white rounded-[5rem] border border-slate-100 shadow-xl relative overflow-hidden flex flex-col justify-center h-full">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-50 rounded-full -mr-40 -mt-40 blur-[100px]" />
                <h4 className="text-4xl font-serif font-bold mb-12 flex items-center gap-8 relative z-10"><div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg"><Languages size={32} /></div>Maîtrise Linguistique</h4>
                <div className="space-y-10 relative z-10 flex-1 flex flex-col justify-center">
                  {[
                    { n: 'Anglais', v: '955 pts • TOEIC', p: '90%' },
                    { n: 'Arabe', v: 'Langue Maternelle', p: '100%' },
                    { n: 'Français', v: 'Bilingue', p: '100%' },
                    { n: 'Italien', v: 'Usage Professionnel', p: '80%' }
                  ].map(l => (
                    <div key={l.n}>
                      <div className="flex justify-between text-lg font-bold mb-3 tracking-[0.1em]"><span className="uppercase text-slate-500">{l.n}</span><span className="text-blue-600 font-serif italic">{l.v}</span></div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} whileInView={{ width: l.p }} viewport={{ once: true }} className="h-full bg-blue-600 rounded-full shadow-lg" transition={{ duration: 1.8, ease: "easeOut" }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 bg-slate-50/20 relative scroll-mt-24">
        <div className="max-w-7xl mx-auto px-10 md:px-16">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-24">
            <div>
              <SectionHeader title="Entrons en contact" subtitle="Me Contacter" />
              <p className="text-2xl text-slate-500 font-light leading-relaxed mb-16">Disponible pour échanger sur vos projets financiers ou toute opportunité stratégique. Donnons ensemble du sens à vos données.</p>
              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email', value: 'Benothmen112@gmail.com', href: 'mailto:Benothmen112@gmail.com' },
                  { icon: Phone, label: 'Mobile', value: '06 01 16 01 67', href: 'tel:+33601160167' },
                  { icon: MapPin, label: 'Adresse', value: '52 rue Jean Jaurès, 92170 Vanves', href: null }
                ].map((item, i) => (
                  <motion.div key={i} whileHover={item.href ? { x: 15 } : {}} className="flex items-center gap-8 p-8 rounded-3xl bg-white border border-slate-100 shadow-sm transition-all hover:shadow-xl">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900"><item.icon size={28} /></div>
                    <div><p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>{item.href ? <a href={item.href} className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors">{item.value}</a> : <p className="text-xl font-bold text-slate-900">{item.value}</p>}</div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-900/5 p-12 md:p-20 rounded-[5rem] border border-slate-200/50 shadow-3xl relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/30 rounded-full -mr-40 -mt-40 blur-[120px] -z-10" />
              <form action="https://formspree.io/f/xaqderjb" method="POST" className="space-y-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3"><label className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 ml-6">Nom Complet</label><input name="name" required placeholder="Jean Dupont" className="w-full px-8 py-6 bg-white/80 border border-slate-200 rounded-3xl focus:border-blue-600 outline-none transition-all shadow-sm" /></div>
                  <div className="space-y-3"><label className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 ml-6">Email</label><input type="email" name="email" required placeholder="jean@pro.fr" className="w-full px-8 py-6 bg-white/80 border border-slate-200 rounded-3xl focus:border-blue-600 outline-none transition-all shadow-sm" /></div>
                </div>
                <div className="space-y-3"><label className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 ml-6">Entreprise</label><div className="relative"><Building2 className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400" size={24} /><input name="company" placeholder="Nom de votre société" className="w-full pl-20 pr-8 py-6 bg-white/80 border border-slate-200 rounded-3xl focus:border-blue-600 outline-none transition-all shadow-sm" /></div></div>
                <div className="space-y-3"><label className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 ml-6">Message</label><textarea name="message" required rows={4} placeholder="Comment puis-je vous aider ?" className="w-full px-8 py-6 bg-white/80 border border-slate-200 rounded-3xl focus:border-blue-600 outline-none resize-none transition-all shadow-sm" /></div>
                <motion.button whileHover={{ scale: 1.02, y: -5, backgroundColor: '#1e40af' }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-8 bg-slate-900 text-white rounded-3xl font-bold uppercase tracking-[0.4em] text-sm shadow-xl transition-all">Envoyer ma demande</motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-10 md:px-16 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left"><h4 className="text-3xl font-serif font-bold mb-4 tracking-tighter text-slate-900">ISSAM BEN OTHMEN<span className="text-blue-600">.</span></h4><p className="text-slate-400 text-sm font-bold uppercase tracking-[0.3em]">Contrôleur de Gestion & Analyste BI</p></div>
          <div className="flex gap-12"><motion.a whileHover={{ scale: 1.3, color: '#2563eb' }} href="https://www.linkedin.com/in/issam-ben-othmen/" className="text-slate-400"><Linkedin size={32} /></motion.a><motion.a whileHover={{ scale: 1.3, color: '#000000' }} href="#" className="text-slate-400"><Github size={32} /></motion.a></div>
          <p className="text-slate-300 text-xs font-bold uppercase tracking-[0.5em]">© {new Date().getFullYear()} ISSAM. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
