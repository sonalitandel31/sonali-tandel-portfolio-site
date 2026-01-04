import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-10 px-4">
      <div className="container mx-auto text-center space-y-4">

        {/* COPYRIGHT */}
        <p className="text-sm text-gray-400">
          &copy; {currentYear} Sonali Tandel. All rights reserved.
        </p>

        {/* LINKS */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm">

          <a
            href="/assets/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline transition-colors"
          >
            Resume
          </a>

          <a
            href="mailto:tandelsonali31@gmail.com"
            className="hover:underline transition-colors"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/sonali-tandel/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline transition-colors"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/sonalitandel31/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline transition-colors"
          >
            GitHub
          </a>

        </div>

        {/* OPTIONAL SMALL NOTE */}
        <p className="text-xs text-gray-500 mt-2">
          Designed & Developed by Sonali Tandel
        </p>
      </div>
    </footer>
  );
};

export default Footer;
