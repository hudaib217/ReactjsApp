import { FaGraduationCap, FaCalendar, FaAward } from 'react-icons/fa';

// Static education data - Edit this array to update your education
const educationData = [
  {
    id: 1,
    institution: 'University of Technology',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    startDate: '2018-09-01',
    endDate: '2022-06-01',
    description: 'Focused on software engineering, algorithms, and data structures. Participated in various coding competitions and hackathons. Completed a capstone project on web application development.',
    grade: '3.8 GPA',
  },
  {
    id: 2,
    institution: 'Tech Academy',
    degree: 'Full Stack Web Development Bootcamp',
    field: 'Web Development',
    startDate: '2022-07-01',
    endDate: '2022-12-01',
    description: 'Intensive bootcamp covering MERN stack, modern JavaScript, DevOps practices, and cloud deployment. Built multiple full-stack projects and collaborated with teams.',
    grade: 'Certificate of Completion',
  },
  {
    id: 3,
    institution: 'Online Learning Platform',
    degree: 'Advanced React & Node.js',
    field: 'Advanced Web Development',
    startDate: '2023-01-01',
    endDate: null, // null means "Present"
    description: 'Continuous learning in advanced React patterns, Node.js microservices, GraphQL, and modern deployment strategies.',
    grade: 'In Progress',
  },
];

const Education = () => {
  const formatDate = (date) => {
    if (!date) return 'Present';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section id="education" className="min-h-screen bg-gradient-to-b from-secondary-900 to-secondary-800 py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-['Poppins']">
            <span className="text-gradient">Education</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            My academic journey and qualifications
          </p>
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto space-y-6">
          {educationData.map((edu, index) => (
            <div
              key={edu.id}
              className="glass p-6 md:p-8 rounded-2xl card-hover group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                {/* Left Side */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <FaGraduationCap className="text-white text-2xl" />
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-gradient transition-all font-['Poppins']">
                        {edu.degree}
                      </h3>
                      <h4 className="text-lg md:text-xl text-primary-400 font-semibold mt-1">
                        {edu.field}
                      </h4>
                    </div>
                  </div>

                  <p className="text-gray-300 text-lg mb-3">
                    {edu.institution}
                  </p>

                  {edu.grade && (
                    <div className="flex items-center gap-2 mb-3">
                      <FaAward className="text-accent-400" />
                      <p className="text-gray-400">Grade: <span className="text-white font-semibold">{edu.grade}</span></p>
                    </div>
                  )}

                  {edu.description && (
                    <p className="text-gray-400 leading-relaxed mt-4">
                      {edu.description}
                    </p>
                  )}
                </div>

                {/* Right Side - Date */}
                <div className="flex items-center gap-2 px-4 py-2 glass rounded-lg border border-primary-500/30">
                  <FaCalendar className="text-primary-400" />
                  <span className="text-gray-300 font-medium whitespace-nowrap">
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
