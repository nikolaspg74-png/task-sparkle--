import React from 'react';
import { Sparkles } from 'lucide-react';
import { APP_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <Sparkles className="text-brand-purple" />
              <span className="text-2xl font-bold">Task Sparkle ✨</span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs">
              Tornando a jornada da educação infantil mais leve, divertida e organizada para toda a família.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-8 text-sm font-medium">
             <a href={APP_LINKS.LOGIN} className="text-slate-400 hover:text-white transition-colors">Entrar</a>
             <a href={APP_LINKS.REGISTER} className="text-slate-400 hover:text-white transition-colors">Criar Conta</a>
             <a href="#" className="text-slate-400 hover:text-white transition-colors">Suporte</a>
          </div>

          {/* Copyright */}
          <div className="text-slate-500 text-xs text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Task Sparkle.</p>
            <p>Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;