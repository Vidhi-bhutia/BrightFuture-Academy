import React from 'react';
import { motion } from 'motion/react';
import { ANNOUNCEMENTS } from '../data';
import { Bell, Calendar, ArrowRight } from 'lucide-react';

export const NoticeBoard = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
              Stay Updated
            </span>
            <h2 className="text-4xl font-display font-bold text-slate-900">
              Latest Announcements
            </h2>
          </div>
          <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Notices <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {ANNOUNCEMENTS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-primary/20 hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                <Bell size={24} />
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm mb-4 font-medium">
                <Calendar size={14} /> {item.date}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-600 leading-relaxed line-clamp-3">
                {item.content}
              </p>
              <button className="mt-6 text-primary font-bold text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                Read More <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
