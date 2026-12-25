import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  Sparkles,
  Menu,
  X,
  Star,
  Rocket,
  LayoutDashboard,
  Cpu,
  FileText,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";


const Banner = () => (

  <div className="w-full text-center py-2 text-[10px] md:text-xs font-medium tracking-[0.2em] bg-linear-to-r from-indigo-950 via-purple-900 to-black text-indigo-200 border-b border-white/5 uppercase">
    ⚡ AI Resume Builder • Trusted by 10,000+ Developers • Premium Experience
  </div>
);


const Hero = () => {
  const { user } = useSelector((state) => state.auth || { user: null });
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleStart = () => {
    if (user) {
      navigate("/app");
    } else {
      navigate("/app?state=register");
    }
  };

  return (
    <section className="relative px-6 md:px-20 pt-8 pb-32 overflow-hidden">
      { }
      <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />

      { }
      <nav className="relative z-50 flex justify-between items-center backdrop-blur-md bg-white/5 border border-white/10 px-6 py-4 rounded-2xl">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          { }
          <div className="w-8 h-8 bg-linear-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <Sparkles size={18} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-white">CVORA</h1>
        </div>

        <div className="hidden md:flex gap-10 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Reviews</a>
        </div>

        <div className="hidden md:flex gap-4 items-center">
          {!user ? (
            <>
              <Link to="/app?state=login" className="text-sm font-medium text-slate-300 hover:text-white transition">
                Sign In
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStart}
                className="px-6 py-2.5 rounded-xl bg-white text-black text-sm font-bold shadow-xl hover:bg-slate-100 transition"
              >
                Get Started
              </motion.button>
            </>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/app")}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold shadow-lg shadow-indigo-500/20"
            >
              <LayoutDashboard size={16} />
              Dashboard
            </motion.button>
          )}
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      { }
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}

            className="absolute top-24 left-6 right-6 p-6 bg-[#0f172a] border border-white/10 rounded-2xl z-100 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#features" onClick={() => setMenuOpen(false)} className="text-slate-300">Features</a>
              <a href="#testimonials" onClick={() => setMenuOpen(false)} className="text-slate-300">Reviews</a>
              <button onClick={handleStart} className="w-full py-3 bg-purple-600 rounded-xl text-white font-bold">Start Building</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      { }
      <div className="relative z-10 text-center mt-24 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-bold tracking-widest uppercase">
            Elevate Your Career
          </span>
          <h1 className="mt-8 text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Build a <span className="bg-clip-text text-transparent bg-linear-to-r from-purple-400 to-indigo-400">Premium Resume</span> <br/> In Minutes.
          </h1>

          <p className="mt-8 text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            AI-powered resumes designed to bypass ATS filters and land you more interviews.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(139, 92, 246, 0.5)" }}
              whileTap={{ scale: 0.98 }}
              onClick={handleStart}
              className="group px-10 py-5 rounded-2xl bg-linear-to-r from-purple-600 to-indigo-600 text-white font-bold text-lg flex items-center gap-3 transition-all"
            >
              <Rocket size={20} className="group-hover:rotate-12 transition-transform" />
              Build My Resume
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


const Features = () => {
  const data = [
    { icon: <Zap size={22} />, title: "AI Generation", desc: "Our engine writes impact-driven bullet points for you." },
    { icon: <ShieldCheck size={22} />, title: "Privacy First", desc: "Your data is encrypted. We never sell your personal info." },
    { icon: <Sparkles size={22} />, title: "ATS Optimized", desc: "Templates tested against major industry scanners." },
    { icon: <Rocket size={22} />, title: "Career Insights", desc: "Real-time feedback on your resume's strength." },
    { icon: <Cpu size={22} />, title: "Smart Keywords", desc: "Automatically injects relevant skills based on roles." },
    { icon: <FileText size={22} />, title: "Multi-Format", desc: "Export to PDF, Docx, or share via a private link." },
  ];

  return (
    <section id="features" className="px-6 md:px-20 py-32 bg-white/[0.02]">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Everything you need to <span className="text-indigo-400">stand out.</span></h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {data.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-linear-to-b from-white/10 to-transparent border border-white/5 hover:border-purple-500/30 transition-all group"
          >
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              {f.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};


const Testimonials = () => {
  const users = [
    { name: "Arjun Mehta", img: "https://i.pravatar.cc/100?img=11", text: "Got an offer from Google! The AI bullet points were a lifesaver." },
    { name: "Sanya Malhotra", img: "https://i.pravatar.cc/100?img=5", text: "Best decision I ever made for my career. The UI is just premium." },
    { name: "Karthik R.", img: "https://i.pravatar.cc/100?img=13", text: "The ATS score feature helped me fix keywords I missed." },
    { name: "Priya Singh", img: "https://i.pravatar.cc/100?img=22", text: "Clean, fast, and professional. 10/10 recommend." },
  ];

  return (
    <section id="testimonials" className="py-32 overflow-hidden">
      <h2 className="text-center text-4xl font-bold text-white mb-16 tracking-tight">Loved by high-growth professionals</h2>

      <div className="flex animate-marquee gap-8">
        {[...users, ...users].map((u, i) => (
          <div key={i} className="min-w-[320px] p-8 bg-[#0f172a] border border-white/5 rounded-3xl relative">
            <div className="flex items-center gap-4 mb-6">
              <img src={u.img} className="w-12 h-12 rounded-full border-2 border-purple-500/20" alt={u.name} />
              <div>
                <h4 className="text-white font-bold">{u.name}</h4>
                <div className="flex gap-1">
                  {Array(5).fill().map((_, j) => <Star key={j} size={12} className="fill-yellow-500 text-yellow-500" />)}
                </div>
              </div>
            </div>
            <p className="text-slate-300 italic leading-relaxed font-medium">"{u.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};


const Contact = () => (
  <section id="contact" className="py-32 px-6">
    <div className="max-w-5xl mx-auto rounded-3xl bg-linear-to-br from-indigo-900/30 to-purple-900/30 border border-white/10 p-12 text-center backdrop-blur-xl">
      <h2 className="text-4xl text-white font-bold mb-4">Get in touch</h2>
      <p className="text-slate-400 mb-12 max-w-md mx-auto">Have questions? Our team typically responds within a few hours.</p>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center group">
          <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-purple-400 mb-4 group-hover:bg-purple-500/20 transition-colors">
            <Mail size={20} />
          </div>
          <p className="text-white font-bold mb-1">Email Support</p>
          <a href="mailto:support@cvora.ai" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">support@cvora.ai</a>
        </div>

        <div className="flex flex-col items-center group">
          <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-purple-400 mb-4 group-hover:bg-purple-500/20 transition-colors">
            <Phone size={20} />
          </div>
          <p className="text-white font-bold mb-1">Call Us</p>
          <p className="text-slate-400 text-sm">+91 98765 43210</p>
        </div>

        <div className="flex flex-col items-center group">
          <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-purple-400 mb-4 group-hover:bg-purple-500/20 transition-colors">
            <MapPin size={20} />
          </div>
          <p className="text-white font-bold mb-1">Headquarters</p>
          <p className="text-slate-400 text-sm">Chandigarh, India</p>
        </div>
      </div>
    </div>
  </section>
);


const Footer = () => (
  <footer className="border-t border-white/5 bg-black/40 py-12 text-center">
    <div className="mb-6 flex justify-center items-center gap-2">
      <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
        <Sparkles size={12} className="text-white" />
      </div>
      <span className="text-white font-bold tracking-tighter">CVORA</span>
    </div>
    <p className="text-slate-500 text-sm">© 2026 Cvora AI. All rights reserved.</p>
  </footer>
);


const Home = () => {
  return (
    <div className="bg-[#070b14] font-sans selection:bg-purple-500/30 selection:text-purple-200">
      <Banner />
      <Hero />
      <Features />
      <Testimonials />
      <Contact />
      <Footer />

      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default Home;