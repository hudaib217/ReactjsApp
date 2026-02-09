import { useState, useEffect } from 'react';
import { fetchProjects, getVideoUrl } from '../services/api';
import { FaGithub, FaExternalLinkAlt, FaPlay } from 'react-icons/fa';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await fetchProjects();
      setProjects(data);
      setError(null);
    } catch (err) {
      setError('Failed to load projects');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="projects" className="min-h-screen bg-gradient-to-b from-secondary-800 to-secondary-900 py-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading projects...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="projects" className="min-h-screen bg-gradient-to-b from-secondary-800 to-secondary-900 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-red-400">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="min-h-screen bg-gradient-to-b from-secondary-800 to-secondary-900 py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-['Poppins']">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            A showcase of my recent work and accomplishments
          </p>
        </div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className="text-center glass p-12 rounded-2xl">
            <FaPlay className="text-6xl text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">
              No projects added yet. Add your amazing projects through the API!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project._id}
                className="group glass rounded-2xl overflow-hidden card-hover animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Video Player */}
                {project.videoId && (
                  <div className="relative aspect-video bg-secondary-950 overflow-hidden">
                    <video
                      controls
                      className="w-full h-full object-cover"
                      poster=""
                      preload="metadata"
                    >
                      <source
                        src={getVideoUrl(project.videoId)}
                        type="video/mp4"
                      />
                      Your browser does not support the video tag.
                    </video>
                    {/* Video Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                )}

                {/* Project Info */}
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-gradient transition-all font-['Poppins']">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-gradient-to-r from-primary-500/20 to-accent-500/20 text-primary-300 text-sm rounded-lg border border-primary-500/30 font-medium hover:from-primary-500/30 hover:to-accent-500/30 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 glass rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 group/link"
                      >
                        <FaGithub size={20} className="group-hover/link:scale-110 transition-transform" />
                        <span className="font-medium">Code</span>
                      </a>
                    )}
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300 hover:scale-105 group/link"
                      >
                        <FaExternalLinkAlt size={18} className="group-hover/link:scale-110 transition-transform" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
