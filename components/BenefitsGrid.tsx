import React from 'react';
import { BENEFITS, APP_LINKS } from '../constants';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const BenefitsGrid: React.FC = () => {
  // Define simple container variants for staggering children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Define card variants for the entry animation
  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 50
      }
    }
  };

  return (
    <section className="py-24 bg-slate-900 relative">
      {/* Section Divider Curved */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-16 text-slate-950 fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
            🌟 Benefícios do <span className="text-purple-500">Task Sparkle ✨</span>
          </h2>
          <p className="text-lg text-slate-400">
            Muito mais que um organizador de tarefas. Um sistema completo para transformar a dinâmica da sua casa.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="bg-slate-800 p-8 rounded-3xl shadow-lg hover:shadow-purple-900/10 border border-slate-700 transition-all duration-300 flex flex-col items-start"
              >
                <div className={`p-4 rounded-2xl mb-6 ${benefit.bgColor} ${benefit.color} inline-flex`}>
                  <Icon size={32} strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {benefit.id}. {benefit.title}
                </h3>
                <p className="text-slate-400 leading-relaxed flex-grow">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA within the section */}
        <div className="mt-20 text-center">
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600">
                <a 
                    href={APP_LINKS.REGISTER}
                    className="block px-10 py-5 bg-slate-900 rounded-full text-xl font-bold text-white hover:text-purple-400 transition-colors relative group"
                >
                    Comece a usar agora
                    <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">Experimente grátis. Cancele quando quiser.</p>
        </div>
      </div>
    </section>
  );
};

export default BenefitsGrid;