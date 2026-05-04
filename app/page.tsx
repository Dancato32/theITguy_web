"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Terminal, Shield, Globe, MessageCircle, ArrowRight, Zap, Key, Check, Command } from 'lucide-react';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    setIsLoggedIn(!!localStorage.getItem('theitguy_auth'));
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('theitguy_auth');
    setIsLoggedIn(false);
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 20 } 
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-600/10 selection:text-blue-700 relative overflow-hidden font-jakarta">
      {/* Dynamic Mouse Spotlight */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(37,99,235,0.03), transparent 40%)`
        }}
      />

      {/* Parallax Background Elements */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0 w-full h-full pointer-events-none">
        <div className="absolute inset-0 bg-grid opacity-40"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[140px]"></div>
        <div className="absolute top-[30%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-500/10 blur-[160px]"></div>
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[140px]"></div>
      </motion.div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled ? 'py-4 bg-white/80 backdrop-blur-xl border-slate-200/60 shadow-sm' : 'py-6 bg-transparent border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-lg shadow-slate-900/10 group-hover:scale-110 transition-transform duration-300">
              <Command size={20} strokeWidth={2.5} />
            </div>
            <span className="font-heading text-2xl font-bold tracking-tight text-slate-900">theITguy</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-8 text-sm font-semibold text-slate-500">
              <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it Works</a>
              <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
            </div>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex items-center gap-4">
              {isLoggedIn ? (
                <>
                  <span className="text-sm font-bold text-slate-500">My Account</span>
                  <button onClick={handleLogout} className="text-sm font-bold text-rose-500 hover:text-rose-600 transition-colors px-2">Logout</button>
                </>
              ) : (
                <>
                  <a href="/auth" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors px-2">Login</a>
                  <a href="/auth" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-slate-900/10 hover:bg-slate-800 transition-all active:scale-95">
                    Sign Up Free
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-44 pb-32 px-6 text-center max-w-5xl mx-auto flex flex-col justify-center min-h-[90vh]">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-7xl md:text-9xl font-bold tracking-tight mb-10 leading-[0.95] text-slate-900"
        >
          Your personal <br className="hidden md:block"/> 
          <span className="gradient-text-blue">IT Department.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl text-slate-500 font-medium max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          An autonomous, proactive IT agent that lives on your computer and manages everything via WhatsApp. Never troubleshoot again.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          {isLoggedIn ? (
            <a 
              href="/theITguy_Installer.bat" 
              download
              className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-900/10 hover:bg-slate-800 hover:-translate-y-1 active:translate-y-0 group"
            >
              Download the Beta
              <ArrowRight size={20} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform" />
            </a>
          ) : (
            <a 
              href="/auth"
              className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-900/10 hover:bg-slate-800 hover:-translate-y-1 active:translate-y-0 group"
            >
              Sign Up to Download
              <ArrowRight size={20} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform" />
            </a>
          )}
          <a href="/docs" className="w-full sm:w-auto bg-white text-slate-600 px-10 py-5 rounded-2xl font-bold text-lg transition-all border border-slate-200 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 text-center">
            View Documentation
          </a>
        </motion.div>
      </section>

      {/* The Problem Section */}
      <section className="relative z-10 py-32 px-6">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-5xl mx-auto bg-white rounded-[2.5rem] p-12 md:p-24 shadow-2xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-50 rounded-full blur-[100px] opacity-60 -translate-y-1/2 translate-x-1/2"></div>
          
          <motion.div variants={fadeUp} className="font-bold text-xs uppercase tracking-[0.2em] text-blue-600 mb-10">The Core Problem</motion.div>
          <motion.h2 variants={fadeUp} className="font-heading text-5xl md:text-6xl font-bold leading-[1.1] mb-10 text-slate-900 max-w-3xl">
            &quot;Your computer broke. You didn&apos;t know until it was too late.&quot;
          </motion.h2>
          <motion.p variants={fadeUp} className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl">
            Traditional antivirus is noisy and reactive. They wait for failure, then expect you to fix it. You aren&apos;t an IT pro. You shouldn&apos;t have to be.
          </motion.p>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="font-heading text-5xl md:text-6xl font-bold mb-6 tracking-tight text-slate-900">A paradigm shift.</h2>
          <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium">We replaced the complicated dashboard with a single conversational engine.</p>
        </motion.div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {[
            {
              title: "LLM Brain Architecture",
              desc: "Powered by Claude 3.5 Sonnet. The system understands your CPU, RAM, and logs in real-time.",
              icon: <Terminal className="text-blue-600" size={26} />
            },
            {
              title: "WhatsApp Interface",
              desc: "No apps to open. When your PC has an issue, it texts you on WhatsApp in plain English.",
              icon: <MessageCircle className="text-emerald-600" size={26} />
            },
            {
              title: "Autonomous Internet",
              desc: "Tell it what you need. It browses, finds the official source, and installs it safely.",
              icon: <Globe className="text-indigo-600" size={26} />
            },
            {
              title: "Permission-First",
              desc: "The system never executes a high-risk command without your explicit text approval.",
              icon: <Shield className="text-rose-600" size={26} />
            },
            {
              title: "Encrypted Vault",
              desc: "Securely stores credentials locally using military-grade AES. Nothing touches our cloud.",
              icon: <Key className="text-amber-600" size={26} />
            },
            {
              title: "Proactive Monitor",
              desc: "A background daemon silently watches your vitals 24/7, catching leaks before they crash.",
              icon: <Zap className="text-orange-600" size={26} />
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              variants={fadeUp}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 transition-all cursor-pointer group hover:shadow-2xl hover:shadow-blue-600/5"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-8 transition-all duration-300 group-hover:bg-slate-900 group-hover:text-white group-hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4 tracking-tight text-slate-900">{feature.title}</h3>
              <p className="text-slate-600 font-medium leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
          >
            <motion.h2 variants={fadeUp} className="font-heading text-5xl md:text-7xl font-bold mb-8 tracking-tight text-slate-900">How it works</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-500 text-2xl mb-16 font-medium leading-relaxed">Set it up once, and forget it.</motion.p>
            
            <div className="space-y-12">
              {[
                "Download the .exe and run the automated installer.",
                "theITguy runs silently in the background (< 50MB RAM).",
                "When an issue is detected, you receive a WhatsApp text.",
                "Reply 'Yes' and the fix is applied instantly."
              ].map((step, i) => (
                <motion.div key={i} variants={fadeUp} className="flex gap-8 items-start group cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-white border-2 border-slate-100 text-slate-900 flex items-center justify-center font-bold flex-shrink-0 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all duration-300 shadow-sm">
                    {i + 1}
                  </div>
                  <p className="text-slate-600 text-xl pt-2 font-medium group-hover:text-slate-900 transition-colors leading-tight">{step}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, type: "spring" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/20 to-indigo-400/20 blur-[120px] opacity-60"></div>
            
            <motion.div 
              animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
              className="bg-white p-10 rounded-[3rem] relative z-10 shadow-2xl shadow-slate-200 border border-slate-100"
            >
              <div className="flex items-center gap-3 mb-12 pb-8 border-b border-slate-100">
                <div className="w-3.5 h-3.5 rounded-full bg-rose-400 shadow-sm"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-amber-400 shadow-sm"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-400 shadow-sm"></div>
                <div className="ml-4 text-xs text-slate-400 font-bold tracking-[0.2em] uppercase">WhatsApp AI Engine</div>
              </div>
              
              <div className="space-y-8 font-jakarta">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: -20 }} whileInView={{ opacity: 1, scale: 1, x: 0 }} transition={{ type: "spring", bounce: 0.5, delay: 0.3 }}
                  className="flex gap-5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Command size={20} className="text-white" />
                  </div>
                  <div className="bg-slate-50 p-6 rounded-[2rem] rounded-tl-none border border-slate-100 text-[15px] text-slate-700 w-full max-w-[85%] shadow-sm leading-relaxed">
                    Chrome is consuming 6GB of RAM. Your system is throttling. Should I clear suspended tabs?
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: 20 }} whileInView={{ opacity: 1, scale: 1, x: 0 }} transition={{ type: "spring", bounce: 0.5, delay: 1.5 }}
                  className="flex gap-5 flex-row-reverse"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-600/20">
                    <span className="text-white text-xs font-bold uppercase tracking-widest">YOU</span>
                  </div>
                  <div className="bg-blue-600 p-6 rounded-[2rem] rounded-tr-none text-[15px] text-white max-w-[85%] font-bold shadow-lg shadow-blue-500/20">
                    Yes please
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, y: 20 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", bounce: 0.5, delay: 2.8 }}
                  className="flex gap-5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Command size={20} className="text-white" />
                  </div>
                  <div className="bg-slate-50 p-6 rounded-[2rem] rounded-tl-none border border-slate-100 text-[15px] text-slate-700 max-w-[85%] shadow-sm leading-relaxed">
                    Done. Freed up 4.2GB of RAM. System performance restored.
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-40 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="font-heading text-5xl md:text-6xl font-bold mb-6 tracking-tight text-slate-900">One clear choice.</motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-slate-500 text-2xl font-medium">No complicated tiers. Simple value.</motion.p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ type: "spring", bounce: 0.4 }}
            className="bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-lg flex flex-col h-full"
          >
            <h3 className="font-heading text-3xl font-bold mb-4 text-slate-900">Community</h3>
            <div className="font-heading font-extrabold text-6xl mb-10 text-slate-900">$0</div>
            <ul className="font-sans text-slate-500 font-bold space-y-6 mb-16 flex-grow">
              <li className="flex gap-4 items-center"><Check size={20} className="text-blue-600" /> Bring your own API keys</li>
              <li className="flex gap-4 items-center"><Check size={20} className="text-blue-600" /> Full source code access</li>
              <li className="flex gap-4 items-center"><Check size={20} className="text-blue-600" /> Local processing only</li>
            </ul>
            <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 px-8 py-5 rounded-2xl font-bold text-lg transition-colors">View on GitHub</button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ type: "spring", bounce: 0.4, delay: 0.1 }}
            className="bg-slate-900 text-white p-16 rounded-[3rem] shadow-2xl shadow-blue-900/30 flex flex-col h-full relative overflow-hidden transform md:scale-110"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600 rounded-full blur-[80px] opacity-40 -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="inline-flex px-4 py-1.5 bg-blue-600 text-white text-[10px] font-bold rounded-full mb-8 w-fit tracking-[0.2em] uppercase">Most Popular</div>
            <h3 className="font-heading text-3xl font-bold mb-4">Pro</h3>
            <div className="font-heading font-extrabold text-6xl mb-10">$10<span className="text-2xl font-medium text-slate-400">/mo</span></div>
            <ul className="font-sans text-slate-300 font-bold space-y-6 mb-16 flex-grow">
              <li className="flex gap-4 items-center"><Check size={20} className="text-blue-400" /> No setup required</li>
              <li className="flex gap-4 items-center"><Check size={20} className="text-blue-400" /> API costs included</li>
              <li className="flex gap-4 items-center"><Check size={20} className="text-blue-400" /> Priority 24/7 monitoring</li>
              <li className="flex gap-4 items-center"><Check size={20} className="text-blue-400" /> 1-click installation</li>
            </ul>
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white px-8 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-blue-600/40 hover:scale-[1.02] active:scale-[0.98]">Get Early Access</button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-40 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto bg-slate-900 p-20 rounded-[4rem] relative overflow-hidden shadow-2xl shadow-slate-900/20"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[3px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
          
          <h2 className="font-heading text-5xl md:text-7xl font-bold mb-8 tracking-tight text-white">Hire your new IT guy.</h2>
          <p className="text-slate-400 text-2xl mb-16 max-w-2xl mx-auto font-medium leading-relaxed">Join the beta today and experience the first autonomous PC agent.</p>
          
          <button className="bg-white text-slate-900 hover:bg-slate-100 px-12 py-6 rounded-[2rem] font-bold text-2xl transition-all shadow-2xl shadow-white/10 hover:scale-105 active:scale-95">
            Get Early Access
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-16 px-6 text-center border-t border-slate-200 bg-white/50 backdrop-blur-md">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
            <Command size={16} strokeWidth={3} />
          </div>
          <span className="font-heading text-2xl font-bold tracking-tight text-slate-900">theITguy</span>
        </div>
        <p className="text-slate-500 font-bold text-sm tracking-widest uppercase">Your computer. Managed. Silent. Smart.</p>
        <div className="mt-8 text-slate-400 text-xs font-bold">© 2026 theITguy. All rights reserved.</div>
      </footer>
    </div>
  );
}
