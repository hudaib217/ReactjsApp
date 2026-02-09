import { useState, useEffect } from 'react';
import { FaCode, FaServer, FaDatabase, FaTools } from 'react-icons/fa';

// Static skills data - Edit this array to update your skills
const skillsData = [
  // Frontend Skills
  { id: 1, name: 'React', proficiency: 90, category: 'Frontend' },
  { id: 2, name: 'JavaScript', proficiency: 95, category: 'Frontend' },
  { id: 3, name: 'TypeScript', proficiency: 85, category: 'Frontend' },
  { id: 4, name: 'HTML/CSS', proficiency: 95, category: 'Frontend' },
  { id: 5, name: 'Tailwind CSS', proficiency: 90, category: 'Frontend' },
  { id: 6, name: 'Next.js', proficiency: 85, category: 'Frontend' },

  // Backend Skills
  { id: 7, name: 'Node.js', proficiency: 90, category: 'Backend' },
  { id: 8, name: 'Express', proficiency: 88, category: 'Backend' },
  { id: 9, name: 'Python', proficiency: 80, category: 'Backend' },
  { id: 10, name: 'RESTful APIs', proficiency: 92, category: 'Backend' },

  // Database Skills
  { id: 11, name: 'MongoDB', proficiency: 85, category: 'Database' },
  { id: 12, name: 'PostgreSQL', proficiency: 80, category: 'Database' },
  { id: 13, name: 'Redis', proficiency: 75, category: 'Database' },

  // Tools & Others
  { id: 14, name: 'Git & GitHub', proficiency: 90, category: 'Tools' },
  { id: 15, name: 'Docker', proficiency: 78, category: 'Tools' },
  { id: 16, name: 'VS Code', proficiency: 95, category: 'Tools' },
  { id: 17, name: 'Postman', proficiency: 88, category: 'Tools' },
];

const Skills = () => {
  const [visibleSkills, setVisibleSkills] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillId = entry.target.dataset.skillId;
            if (skillId) {
              setVisibleSkills((prev) => new Set([...prev, skillId]));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.skill-card').forEach((card) => {
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const getCategoryIcon = (category) => {
    const icons = {
      Frontend: FaCode,
      Backend: FaServer,
      Database: FaDatabase,
      Tools: FaTools,
    };
    return icons[category] || FaCode;
  };

  const groupedSkills = skillsData.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="min-h-screen bg-gradient-to-b from-secondary-900 to-secondary-800 py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-['Poppins']">
            <span className="text-gradient">Skills & Expertise</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        {/* Skills by Category */}
        <div className="space-y-16">
          {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => {
            const Icon = getCategoryIcon(category);
            return (
              <div
                key={category}
                className="animate-slide-up"
                style={{ animationDelay: `${categoryIndex * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
                    <Icon className="text-white text-xl" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white font-['Poppins']">
                    {category}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-primary-500/50 to-transparent" />
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categorySkills.map((skill, index) => (
                    <div
                      key={skill.id}
                      data-skill-id={skill.id}
                      className="skill-card glass p-6 rounded-xl hover:bg-white/10 transition-all duration-300 card-hover group"
                      style={{ animationDelay: `${(categoryIndex * 0.1) + (index * 0.05)}s` }}
                    >
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-xl font-semibold text-white group-hover:text-gradient transition-all">
                          {skill.name}
                        </h4>
                        <span className="text-primary-400 font-bold text-lg px-3 py-1 rounded-lg bg-primary-500/10">
                          {skill.proficiency}%
                        </span>
                      </div>

                      {/* Animated Progress Bar */}
                      <div className="relative w-full h-3 bg-secondary-700 rounded-full overflow-hidden">
                        <div
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: visibleSkills.has(String(skill.id))
                              ? `${skill.proficiency}%`
                              : '0%',
                          }}
                        >
                          {/* Shine effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
