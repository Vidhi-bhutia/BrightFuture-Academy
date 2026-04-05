import React from 'react';
import { motion } from 'motion/react';
import { FACULTY } from '../data';
import { Linkedin, Twitter, Mail } from 'lucide-react';

export const Faculty = () => {
  return (
    <section id="faculty" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
            Our Educators
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Passionate Minds Behind Our Success
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our faculty members are more than just teachers; they are mentors, guides, and lifelong learners dedicated to shaping the next generation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {FACULTY.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative mb-8 mx-auto w-48 h-48">
                <div className="absolute inset-0 bg-accent rounded-full -z-10 group-hover:scale-110 transition-transform duration-500" />
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">
                  {member.role}
                </p>
                <p className="text-slate-500 text-sm mb-8 italic">
                  {member.qualification}
                </p>

                <div className="flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
                    <Linkedin size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
                    <Twitter size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
                    <Mail size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
