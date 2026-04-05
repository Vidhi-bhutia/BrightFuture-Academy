import React from 'react';
import { motion } from 'motion/react';
import { ADMISSION_STEPS } from '../data';
import { Download, CheckCircle, ArrowRight } from 'lucide-react';

export const Admissions = () => {
  return (
    <section id="admissions" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
              Join Our Community
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8 leading-tight">
              Simple and Transparent Admission Process
            </h2>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              We believe in a holistic evaluation of every student. Our process is designed to understand the child's potential and ensure a perfect fit for both the family and the school.
            </p>

            <div className="space-y-10 relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-100 -z-10" />
              {ADMISSION_STEPS.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-8 items-start group"
                >
                  <div className="w-12 h-12 bg-white rounded-full border-4 border-slate-50 flex items-center justify-center text-primary font-bold text-xl shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-50 p-12 rounded-[40px] border border-slate-100 shadow-xl"
          >
            <div className="bg-white p-10 rounded-3xl shadow-sm mb-10">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Download className="text-primary" size={24} />
                Downloadable Forms
              </h3>
              <div className="space-y-4">
                {[
                  'Admission Prospectus 2026-27',
                  'Application Form (Grade 1-5)',
                  'Application Form (Grade 6-12)',
                  'Medical Fitness Certificate',
                  'Fee Structure & Policy'
                ].map((form) => (
                  <button
                    key={form}
                    className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-primary hover:text-white rounded-xl text-slate-700 font-medium transition-all group"
                  >
                    <span className="flex items-center gap-3">
                      <CheckCircle size={18} className="text-primary group-hover:text-white" />
                      {form}
                    </span>
                    <Download size={18} className="opacity-50 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>

            <div className="text-center">
              <p className="text-slate-500 mb-8 font-medium">
                Have questions? Our admissions team is here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-primary text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-primary/20 hover:bg-opacity-90 transition-all">
                  Book a School Tour
                </button>
                <button className="bg-white text-primary font-bold px-8 py-4 rounded-full border border-slate-200 hover:bg-slate-50 transition-all">
                  Inquiry Form
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
