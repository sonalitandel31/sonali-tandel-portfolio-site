import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ setActiveTab, activeTab }) => { 
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' }, 
    { name: 'Projects', id: 'projects' },
    { name: 'Education', id: 'education' },
    { name: 'Certificates', id: 'certificates' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (tab) => {
    setActiveTab(tab); 
    setMenuOpen(false); 
    window.scrollTo(0, 0); 
  };

  return (
    <>
      <nav className="fixed top-0 w-full bg-white dark:bg-gray-800 dark:text-gray-100 shadow z-50 transition-colors duration-500">
        <div className="container mx-auto px-4 h-16 flex justify-between items-center">
          
          <h1 
            className="text-xl font-bold cursor-pointer hover:text-blue-600 transition-colors duration-300" 
            onClick={() => handleNavClick('hero')}
          >
            Sonali Tandel
          </h1>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button 
                key={link.id}
                onClick={() => handleNavClick(link.id)} 
                className={`transition-colors duration-300 relative py-1 ${
                  activeTab === link.id 
                    ? 'text-blue-600 font-bold border-b-2 border-blue-600' 
                    : 'hover:text-blue-600'
                }`}
              >
                {link.name}
              </button>
            ))}
            <ThemeToggle />
          </div>

          <button
            className="md:hidden text-2xl focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        
        {menuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 transition-colors duration-500">
            <div className="flex flex-col items-center py-4 space-y-4">
              {navLinks.map((link) => (
                <button 
                  key={link.id}
                  onClick={() => handleNavClick(link.id)} 
                  className={`w-full text-center py-2 transition-colors duration-300 ${
                    activeTab === link.id ? 'text-blue-600 font-bold bg-blue-50 dark:bg-gray-700' : 'hover:text-blue-600'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-2">
                <ThemeToggle />
              </div>
            </div>
          </div>
        )}
      </nav>
      <div className="h-16"></div>
    </>
  );
};

export default Navbar;