import React from 'react';
import { motion } from 'motion/react';
import { COURSES } from '../data';
import { BookOpen, GraduationCap, School, ArrowRight } from 'lucide-react';

const icons = {
  BookOpen: <BookOpen size={32} />,
  GraduationCap: <GraduationCap size={32} />,
  School: <School size={32} />,
};

export const Courses = () => {
  return (
    <section id="courses" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
            Our Academic Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Comprehensive Learning for Every Stage
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our curriculum is designed to challenge and inspire students at every level, from their first steps in primary school to their final years preparing for university.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {COURSES.map((course, index) => (
            <motion.div
              key={course.level}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group bg-slate-50 p-10 rounded-[40px] border border-slate-100 hover:border-primary/20 hover:bg-white hover:shadow-2xl transition-all duration-500"
            >
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-primary mb-8 shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                {icons[course.icon as keyof typeof icons]}
              </div>
              <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">
                {course.grades}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 group-hover:text-primary transition-colors">
                {course.level}
              </h3>
              <p className="text-slate-600 leading-relaxed mb-10">
                {course.description}
              </p>
              <button className="text-primary font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn More <ArrowRight size={20} />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-primary rounded-[40px] p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <h3 className="text-3xl font-display font-bold mb-4">
                Curious about our teaching methodology?
              </h3>
              <p className="text-primary-light/80 text-lg">
                Download our detailed curriculum brochure to understand how we integrate technology and values into daily learning.
              </p>
            </div>
            <button className="bg-accent text-primary font-bold px-10 py-5 rounded-full whitespace-nowrap hover:bg-white transition-colors shadow-lg shadow-black/10">
              Download Curriculum (PDF)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
