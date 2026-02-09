import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-40 h-40 rounded-full bg-primary flex items-center justify-center text-white text-6xl font-bold">
              P
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Your Name
          </h1>
          <h2 className="text-2xl md:text-4xl text-primary mb-6">
            Full Stack Developer
          </h2>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Passionate about creating elegant solutions to complex problems.
            Specialized in building modern web applications.
          </p>

          <div className="flex justify-center gap-6 mb-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 hover:text-primary transition-colors"
            >
              <FaGithub size={30} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 hover:text-primary transition-colors"
            >
              <FaLinkedin size={30} />
            </a>
            <a
              href="mailto:your.email@example.com"
              className="text-gray-300 hover:text-primary transition-colors"
            >
              <FaEnvelope size={30} />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
            >
              Get in Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all font-semibold"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
