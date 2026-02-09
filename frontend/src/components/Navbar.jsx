import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [nav, setNav] = useState(false);

  const links = [
    { id: 1, link: 'home' },
    { id: 2, link: 'skills' },
    { id: 3, link: 'projects' },
    { id: 4, link: 'education' },
    { id: 5, link: 'contact' },
  ];

  return (
    <nav className="fixed w-full h-16 bg-secondary shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 h-full flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Portfolio</h1>
        </div>

        <ul className="hidden md:flex gap-8">
          {links.map(({ id, link }) => (
            <li key={id}>
              <a
                href={`#${link}`}
                className="capitalize text-gray-300 hover:text-primary transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div
          onClick={() => setNav(!nav)}
          className="cursor-pointer z-50 text-gray-300 md:hidden"
        >
          {nav ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>

        {nav && (
          <div className="fixed top-0 left-0 w-full h-screen bg-secondary flex flex-col justify-center items-center md:hidden">
            <ul className="flex flex-col items-center gap-8">
              {links.map(({ id, link }) => (
                <li key={id}>
                  <a
                    onClick={() => setNav(false)}
                    href={`#${link}`}
                    className="text-2xl capitalize text-gray-300 hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
