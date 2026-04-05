import React from 'react';
import { motion } from 'motion/react';
import { SCHOOL_INFO } from '../data';
import { ArrowRight, Play } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-slate-50">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-light/5 rounded-l-[100px] -z-10" />
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 bg-accent-soft text-primary font-bold text-sm tracking-widest uppercase rounded-full mb-6">
              Welcome to BrightFuture Academy
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-primary leading-[1.1] mb-6">
              {SCHOOL_INFO.tagline}
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Empowering students with knowledge, character, and skills to excel in an ever-changing world. Join our community of learners in Nagpur.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#admissions"
                className="bg-primary text-white font-bold px-8 py-4 rounded-full flex items-center gap-2 hover:bg-opacity-90 transition-all shadow-lg shadow-primary/20"
              >
                Start Admission <ArrowRight size={20} />
              </a>
              <button className="flex items-center gap-3 text-primary font-bold px-8 py-4 hover:text-primary-light transition-colors">
                <span className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-primary">
                  <Play size={20} fill="currentColor" />
                </span>
                Watch Video
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square">
              <img
                src="https://images.unsplash.com/photo-1523050335392-9bc5675e7753?auto=format&fit=crop&q=80&w=800"
                alt="Students learning"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            
            {/* Floating Stats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 border border-slate-100"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent-soft text-primary rounded-full flex items-center justify-center font-bold text-xl">
                  15+
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Years of Excellence</p>
                  <p className="text-xs text-slate-500">Trusted by Parents</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 border border-slate-100"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-light/10 text-primary rounded-full flex items-center justify-center font-bold text-xl">
                  100%
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Success Rate</p>
                  <p className="text-xs text-slate-500">Academic Results</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
