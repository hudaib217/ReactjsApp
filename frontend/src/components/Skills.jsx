import { FaCode, FaServer, FaDatabase, FaTools } from 'react-icons/fa';

// Static skills data - Edit this array to update your skills
const skillsData = [
  { id: 1, name: 'React', proficiency: 90, category: 'Frontend' },
  { id: 2, name: 'JavaScript', proficiency: 95, category: 'Frontend' },
  { id: 3, name: 'TypeScript', proficiency: 85, category: 'Frontend' },
  { id: 4, name: 'HTML/CSS', proficiency: 95, category: 'Frontend' },
  { id: 5, name: 'Tailwind CSS', proficiency: 90, category: 'Frontend' },
  { id: 6, name: 'Next.js', proficiency: 85, category: 'Frontend' },
  { id: 7, name: 'Node.js', proficiency: 90, category: 'Backend' },
  { id: 8, name: 'Express', proficiency: 88, category: 'Backend' },
  { id: 9, name: 'Python', proficiency: 80, category: 'Backend' },
  { id: 10, name: 'RESTful APIs', proficiency: 92, category: 'Backend' },
  { id: 11, name: 'MongoDB', proficiency: 85, category: 'Database' },
  { id: 12, name: 'PostgreSQL', proficiency: 80, category: 'Database' },
  { id: 13, name: 'Redis', proficiency: 75, category: 'Database' },
  { id: 14, name: 'Git & GitHub', proficiency: 90, category: 'Tools' },
  { id: 15, name: 'Docker', proficiency: 78, category: 'Tools' },
  { id: 16, name: 'VS Code', proficiency: 95, category: 'Tools' },
  { id: 17, name: 'Postman', proficiency: 88, category: 'Tools' },
];

const Skills = () => {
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
    <section id="skills" className="min-h-screen bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-gray-400 text-lg">
            Technologies and tools I work with
          </p>
        </div>

        <div className="space-y-12">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => {
            const Icon = getCategoryIcon(category);
            return (
              <div key={category}>
                <div className="flex items-center gap-3 mb-6">
                  <Icon className="text-primary text-2xl" />
                  <h3 className="text-2xl font-bold text-white">{category}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categorySkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="bg-secondary p-6 rounded-lg"
                    >
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-xl font-semibold text-white">
                          {skill.name}
                        </h4>
                        <span className="text-primary font-bold">
                          {skill.proficiency}%
                        </span>
                      </div>
                      <div className="w-full h-3 bg-gray-700 rounded-full">
                        <div
                          className="h-3 bg-primary rounded-full"
                          style={{ width: `${skill.proficiency}%` }}
                        ></div>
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
