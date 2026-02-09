import { FaGraduationCap, FaCalendar } from 'react-icons/fa';

// Static education data - Edit this array to update your education
const educationData = [
  {
    id: 1,
    institution: 'University of Technology',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    startDate: '2018-09-01',
    endDate: '2022-06-01',
    description: 'Focused on software engineering, algorithms, and data structures. Participated in various coding competitions and hackathons.',
    grade: '3.8 GPA',
  },
  {
    id: 2,
    institution: 'Tech Academy',
    degree: 'Full Stack Web Development Bootcamp',
    field: 'Web Development',
    startDate: '2022-07-01',
    endDate: '2022-12-01',
    description: 'Intensive bootcamp covering MERN stack, modern JavaScript, and cloud deployment.',
    grade: 'Certificate of Completion',
  },
  {
    id: 3,
    institution: 'Online Learning Platform',
    degree: 'Advanced React & Node.js',
    field: 'Advanced Web Development',
    startDate: '2023-01-01',
    endDate: null,
    description: 'Continuous learning in advanced React patterns and Node.js microservices.',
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
    <section id="education" className="min-h-screen bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education
          </h2>
          <p className="text-gray-400 text-lg">
            My academic journey and qualifications
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="bg-secondary p-6 rounded-lg"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <FaGraduationCap className="text-primary text-2xl" />
                    <h3 className="text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                  </div>
                  <h4 className="text-xl text-primary mb-2">{edu.field}</h4>
                  <p className="text-gray-300 mb-2">{edu.institution}</p>
                  {edu.grade && (
                    <p className="text-gray-400 mb-2">Grade: {edu.grade}</p>
                  )}
                  {edu.description && (
                    <p className="text-gray-400 mt-4">{edu.description}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 text-gray-400">
                  <FaCalendar />
                  <span>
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
