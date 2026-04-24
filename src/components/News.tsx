import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';

const articles = [
  {
    title: 'Importance of Regular Health Checkups',
    excerpt: 'Regular medical checkups help detect diseases early and improve treatment outcomes. Prevention is always better than cure.',
    date: 'Oct 24, 2023',
    author: 'Dr. Samuel Lau',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Maternal Health Awareness',
    excerpt: 'Proper antenatal care reduces risks during pregnancy and ensures healthy delivery for both mother and child.',
    date: 'Nov 12, 2023',
    author: 'Dr. Grace Amina',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Fighting Infectious Diseases',
    excerpt: 'Education, vaccination, and hygiene are key to preventing the spread of infections in our community.',
    date: 'Dec 05, 2023',
    author: 'Medical Research Unit',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800'
  }
];

export const News = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-semibold uppercase tracking-widest mb-4">Health Hub</h2>
            <h3 className="text-4xl font-bold">Latest Medical News & Articles</h3>
          </div>
          <motion.button 
            whileHover={{ x: 5 }}
            className="text-primary flex items-center gap-2 font-bold"
          >
            View All News <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              <div className="relative overflow-hidden aspect-video">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary text-background px-3 py-1 rounded-full text-xs font-bold">
                  Health Education
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-primary" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3 text-primary" />
                    {article.author}
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{article.title}</h4>
                <p className="text-muted-foreground mb-6 line-clamp-3">{article.excerpt}</p>
                <button className="text-primary font-bold flex items-center gap-2 text-sm">
                  Read Full Article <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};