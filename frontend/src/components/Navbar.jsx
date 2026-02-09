import { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaCode } from 'react-icons/fa';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 1, link: 'home' },
    { id: 2, link: 'skills' },
    { id: 3, link: 'projects' },
    { id: 4, link: 'education' },
    { id: 5, link: 'contact' },
  ];

  return (
    <nav
      className={`fixed w-full h-20 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-2xl backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg group-hover:shadow-primary-500/50 transition-all duration-300 group-hover:scale-110">
            <FaCode className="text-white text-xl" />
          </div>
          <h1 className="text-2xl font-bold text-gradient font-['Poppins']">
            Portfolio
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-2">
          {links.map(({ id, link }) => (
            <li key={id}>
              <a
                href={`#${link}`}
                className="px-5 py-2 capitalize font-medium text-gray-300 hover:text-white transition-all duration-300 relative group"
              >
                {link}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="ml-4 px-6 py-2.5 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300 hover:scale-105"
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* Mobile Menu Icon */}
        <div
          onClick={() => setNav(!nav)}
          className="cursor-pointer z-50 text-gray-300 md:hidden hover:text-primary-400 transition-colors duration-300"
        >
          {nav ? <FaTimes size={28} /> : <FaBars size={28} />}
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-secondary-900/95 backdrop-blur-lg transform transition-transform duration-300 md:hidden ${
            nav ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <ul className="flex flex-col justify-center items-center h-full gap-8">
            {links.map(({ id, link }) => (
              <li
                key={id}
                className="animate-slide-down"
                style={{ animationDelay: `${id * 0.1}s` }}
              >
                <a
                  onClick={() => setNav(false)}
                  href={`#${link}`}
                  className="text-3xl font-semibold capitalize text-gray-300 hover:text-gradient transition-all duration-300 hover:scale-110 inline-block"
                >
                  {link}
                </a>
              </li>
            ))}
            <li className="animate-slide-down" style={{ animationDelay: '0.6s' }}>
              <a
                onClick={() => setNav(false)}
                href="#contact"
                className="px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-semibold text-xl hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300"
              >
                Get in Touch
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
