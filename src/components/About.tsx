import React from 'react';
import { motion } from 'motion/react';
import { SCHOOL_INFO } from '../data';
import { Target, Eye, CheckCircle2 } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-square">
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800"
                alt="School campus"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent rounded-3xl -z-10 hidden md:block" />
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-light/20 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
              About Our School
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8 leading-tight">
              Nurturing Excellence in the Heart of Nagpur
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              BrightFuture Academy is more than just a school; it's a vibrant community dedicated to the holistic development of every child. With state-of-the-art facilities and a dedicated team of educators, we provide an environment where curiosity is celebrated and potential is realized.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  <Eye size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Our Vision</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {SCHOOL_INFO.vision}
                </p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="w-12 h-12 bg-accent-soft text-primary rounded-xl flex items-center justify-center mb-6">
                  <Target size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Our Mission</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {SCHOOL_INFO.mission}
                </p>
              </div>
            </div>

            <ul className="mt-10 space-y-4">
              {['Holistic Curriculum', 'Expert Faculty', 'Modern Infrastructure', 'Values-Based Education'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="text-primary" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
