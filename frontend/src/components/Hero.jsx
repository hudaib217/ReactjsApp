import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from 'react-icons/fa';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl animate-float"
          style={{
            animationDelay: '1s',
            transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px)`,
          }}
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:100px_100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Profile Image with Glow */}
          <div className="mb-8 flex justify-center animate-scale-in">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 animate-glow" />
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-5xl md:text-6xl font-bold shadow-2xl border-4 border-white/10 group-hover:scale-110 transition-transform duration-500">
                <span className="font-['Poppins']">P</span>
              </div>
            </div>
          </div>

          {/* Greeting Text */}
          <p className="text-primary-400 text-lg md:text-xl mb-4 animate-slide-down font-medium">
            👋 Hello, I'm
          </p>

          {/* Name with Gradient */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 animate-slide-up font-['Poppins']">
            <span className="text-gradient">Your Name</span>
          </h1>

          {/* Typing Effect Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-6 animate-slide-up">
            Full Stack <span className="text-gradient">Developer</span>
          </h2>

          {/* Bio */}
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in">
            Passionate about creating{' '}
            <span className="text-primary-400 font-semibold">elegant solutions</span>{' '}
            to complex problems. Specialized in building modern web applications
            with cutting-edge technologies.
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mb-10 animate-fade-in">
            {[
              { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
              { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: FaEnvelope, href: 'mailto:your.email@example.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noreferrer"
                className="w-12 h-12 md:w-14 md:h-14 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-accent-500 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary-500/50 group"
                aria-label={label}
              >
                <Icon size={24} className="group-hover:scale-110 transition-transform" />
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
            <a
              href="#contact"
              className="group px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-primary-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              Get in Touch
              <FaEnvelope className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#projects"
              className="px-8 py-4 glass text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 border border-white/20 hover:border-primary-500/50"
            >
              View My Work
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <a
              href="#skills"
              className="flex flex-col items-center gap-2 text-gray-400 hover:text-primary-400 transition-colors"
            >
              <span className="text-sm font-medium">Scroll Down</span>
              <FaArrowDown size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
