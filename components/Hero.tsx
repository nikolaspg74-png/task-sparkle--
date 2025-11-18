import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, ArrowRight } from 'lucide-react';
import { APP_LINKS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-[100px] animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-600/20 rounded-full blur-[100px] animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-600/20 rounded-full blur-[100px] animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-sm font-bold mb-6 border border-purple-500/20"
            >
              <Trophy className="w-4 h-4" />
              <span>Gamifique a rotina da família</span>
            </motion.div>

            <h1 className="text-4xl font-black text-center lg:text-left text-white mb-2 leading-tight md:text-6xl lg:text-7xl">
              Task Sparkle ✨
            </h1>
            
            <p className="text-xl md:text-2xl font-medium text-slate-200 mb-6">
              Transforme tarefas em <span className="text-yellow-400 font-bold">aventuras</span>.
            </p>

            <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              O jeito mais divertido de incentivar a obediência, criar responsabilidade e fortalecer os laços familiares. Adeus discussões, olá estrelinhas! ⭐
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href={APP_LINKS.REGISTER}
                className="w-full sm:w-auto px-8 py-4 bg-brand-purple text-white rounded-full font-bold text-lg shadow-xl hover:bg-purple-700 hover:shadow-purple-500/20 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Criar Conta Grátis <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href={APP_LINKS.LOGIN}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-slate-700 text-slate-200 rounded-full font-bold text-lg hover:border-brand-purple hover:text-white transition-all duration-300"
              >
                Já tenho conta
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span>100% Seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span>Funciona em qualquer dispositivo</span>
              </div>
            </div>
          </motion.div>

          {/* Visual/Image Content */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full max-w-lg lg:max-w-none"
          >
            <div className="relative">
                {/* Decorative floating elements */}
                <motion.div 
                    animate={{ y: [0, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="absolute -top-10 -right-4 md:right-10 bg-slate-800 p-4 rounded-2xl shadow-2xl z-20 border border-slate-700 rotate-6"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-yellow-500/20 rounded-full">
                            <Sparkles className="w-6 h-6 text-yellow-400" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 font-bold uppercase">Recompensa</p>
                            <p className="text-sm font-bold text-white">+50 Pontos!</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div 
                    animate={{ y: [0, 15, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-6 -left-4 md:left-0 bg-slate-800 p-4 rounded-2xl shadow-2xl z-20 border border-slate-700 -rotate-3"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-slate-600 overflow-hidden">
                             <img src="https://picsum.photos/seed/kid1/100/100" alt="Avatar" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 font-bold uppercase">Sofia</p>
                            <p className="text-sm font-bold text-green-400">Tarefa Concluída</p>
                        </div>
                    </div>
                </motion.div>

                {/* Main Placeholder Image/Card */}
                <div className="bg-slate-800/50 rounded-[2.5rem] p-2 md:p-4 shadow-2xl border border-slate-700 backdrop-blur-sm transform rotate-1 hover:rotate-0 transition-transform duration-500">
                    <div className="bg-slate-900 rounded-[2rem] overflow-hidden border border-slate-800 aspect-[4/3] relative shadow-inner">
                        {/* Abstract UI Representation */}
                        <div className="absolute inset-0 flex flex-col">
                            <div className="h-14 bg-slate-800/50 flex items-center px-6 border-b border-slate-800">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                            </div>
                            <div className="flex-1 p-6 grid grid-cols-2 gap-4">
                                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4 flex flex-col justify-between">
                                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white mb-2 shadow-lg shadow-indigo-900/20">
                                        <Trophy size={20} />
                                    </div>
                                    <div className="h-2 w-24 bg-indigo-500/20 rounded mb-2"></div>
                                    <div className="h-2 w-16 bg-indigo-500/20 rounded"></div>
                                </div>
                                <div className="bg-pink-500/10 border border-pink-500/20 rounded-2xl p-4 flex flex-col justify-between">
                                     <div className="w-10 h-10 rounded-full bg-pink-600 flex items-center justify-center text-white mb-2 shadow-lg shadow-pink-900/20">
                                        <Sparkles size={20} />
                                    </div>
                                    <div className="h-2 w-24 bg-pink-500/20 rounded mb-2"></div>
                                    <div className="h-2 w-16 bg-pink-500/20 rounded"></div>
                                </div>
                                <div className="col-span-2 bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 flex items-center gap-4">
                                     <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                        <span className="text-xl font-bold">✓</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-2 w-48 bg-slate-700 rounded"></div>
                                        <div className="h-2 w-32 bg-slate-700 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;