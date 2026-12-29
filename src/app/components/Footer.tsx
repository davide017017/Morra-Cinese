import React from 'react';
import { FaGithub, FaBriefcase } from 'react-icons/fa';

const linkClassName =
  'inline-flex min-h-[44px] items-center gap-2 rounded px-3 font-semibold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-white';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex w-full flex-col items-center bg-ink/75 px-4 pb-2 pt-1 text-center text-white">
      <div className="flex flex-wrap items-center justify-center gap-x-4">
        <a href="https://davide-martinico-portfolio.netlify.app/" className={linkClassName}>
          <FaBriefcase size={18} /> Portfolio
        </a>
        <a href="https://github.com/davide017017" className={linkClassName} target="_blank" rel="noopener noreferrer">
          <FaGithub size={18} /> GitHub
        </a>
      </div>
      <p className="text-sm">&copy; {currentYear} | Realizzato da davide017017</p>
    </footer>
  );
};

export default Footer;
