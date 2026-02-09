// Sample data for testing the portfolio application
// You can import this data using Postman or any REST client

// NOTE: Skills and Education are now static in the frontend!
// Edit frontend/src/components/Skills.jsx and frontend/src/components/Education.jsx to update them.

const sampleProjects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce application with user authentication, product management, shopping cart, and payment integration.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
    githubLink: "https://github.com/yourusername/ecommerce",
    liveLink: "https://ecommerce-demo.com"
    // Note: Add video file separately using multipart/form-data
  },
  {
    title: "Social Media Dashboard",
    description: "Analytics dashboard for social media metrics with real-time data visualization and reporting features.",
    technologies: ["React", "Chart.js", "Express", "PostgreSQL"],
    githubLink: "https://github.com/yourusername/social-dashboard",
    liveLink: "https://dashboard-demo.com"
  },
  {
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates, team collaboration, and project tracking.",
    technologies: ["React", "Socket.io", "Node.js", "MongoDB", "Material-UI"],
    githubLink: "https://github.com/yourusername/task-manager",
    liveLink: "https://tasks-demo.com"
  }
];

// Instructions for importing data:
//
// 1. START YOUR BACKEND SERVER:
//    cd backend
//    npm run dev
//
// 2. USE POSTMAN OR THUNDER CLIENT TO SEND POST REQUESTS:
//
// For Projects - Use multipart/form-data:
// POST http://localhost:5000/api/projects
// Body (form-data):
//   - title: "E-Commerce Platform"
//   - description: "A full-stack e-commerce application..."
//   - technologies: ["React","Node.js","MongoDB","Stripe","Redux"]
//   - githubLink: "https://github.com/yourusername/ecommerce"
//   - liveLink: "https://ecommerce-demo.com"
//   - video: [Select a video file from your computer]
//
// Note: For the technologies field in form-data, you need to send it as a JSON string:
// technologies: ["React","Node.js","MongoDB"]
//
// For Contact - Test the contact form (JSON):
// POST http://localhost:5000/api/contact
// Body (JSON):
// {
//   "name": "John Doe",
//   "email": "john@example.com",
//   "message": "Hello, I would like to get in touch!"
// }

console.log('Sample Projects:', JSON.stringify(sampleProjects, null, 2));

module.exports = { sampleProjects };
