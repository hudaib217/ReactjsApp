# MERN Stack Portfolio Application

A full-stack portfolio application built with MongoDB, Express, React, and Node.js. Features a dynamic project section with video upload and playback capabilities using MongoDB GridFS.

## Features

- **Skills Section**: Display your technical skills with proficiency levels
- **Projects Section**: Showcase projects with video demos, technologies used, and links
- **Education Section**: Timeline of your academic background
- **Contact Form**: Allow visitors to send messages
- **Video Upload**: Dynamic project videos stored in MongoDB GridFS
- **Responsive Design**: Fully responsive using Tailwind CSS
- **Modern UI**: Clean, professional interface with smooth animations

## Tech Stack

### Backend
- Node.js & Express
- MongoDB & Mongoose
- GridFS for video storage
- Multer for file uploads
- CORS enabled

### Frontend
- React 19
- Vite
- Tailwind CSS
- Axios
- React Icons

## Project Structure

```
portfolio-app/
├── backend/
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── config/          # Database configuration
│   ├── middleware/      # Upload middleware
│   ├── .env            # Environment variables
│   ├── server.js       # Express server
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/  # React components
    │   ├── services/    # API service layer
    │   ├── App.jsx
    │   └── index.css
    ├── .env
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Open `.env` file in the backend directory
   - Update `MONGODB_URI` with your MongoDB connection string:
     - For local MongoDB: `mongodb://localhost:27017/portfolio`
     - For MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/portfolio`

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. The `.env` file is already configured to connect to `http://localhost:5000`

4. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Skills
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create a new skill
- `PUT /api/skills/:id` - Update a skill
- `DELETE /api/skills/:id` - Delete a skill

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project with video (multipart/form-data)
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project and video
- `GET /api/projects/video/:id` - Stream video file

### Education
- `GET /api/education` - Get all education entries
- `POST /api/education` - Create education entry
- `PUT /api/education/:id` - Update education entry
- `DELETE /api/education/:id` - Delete education entry

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact submissions

## Managing Content (Using Postman/Thunder Client)

Since there's no admin panel, use API tools to manage content:

### Adding a Skill
```http
POST http://localhost:5000/api/skills
Content-Type: application/json

{
  "name": "React",
  "proficiency": 90,
  "category": "Frontend",
  "icon": ""
}
```

### Adding a Project with Video
```http
POST http://localhost:5000/api/projects
Content-Type: multipart/form-data

Fields:
- title: "Project Name"
- description: "Project description"
- technologies: ["React", "Node.js", "MongoDB"]
- githubLink: "https://github.com/username/repo"
- liveLink: "https://example.com"
- video: [select video file]
```

### Adding Education
```http
POST http://localhost:5000/api/education
Content-Type: application/json

{
  "institution": "University Name",
  "degree": "Bachelor of Science",
  "field": "Computer Science",
  "startDate": "2018-09-01",
  "endDate": "2022-06-01",
  "description": "Focused on software engineering",
  "grade": "3.8 GPA"
}
```

## Customization

### Update Personal Information

1. **Hero Section** - Edit `frontend/src/components/Hero.jsx`:
   - Change name, title, bio
   - Update social media links
   - Replace profile image

2. **Contact Info** - Edit `frontend/src/components/Contact.jsx`:
   - Update email, phone, location

3. **Footer** - Edit `frontend/src/components/Footer.jsx`:
   - Update copyright name
   - Update social media links

4. **Colors** - Edit `frontend/tailwind.config.js`:
   - Modify primary and secondary colors

## Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables
2. Deploy backend code
3. Update frontend `.env` with deployed backend URL

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder
3. Set environment variable `VITE_API_URL` to backend URL

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or check Atlas connection string
- Verify network access in MongoDB Atlas
- Check if IP address is whitelisted

### Video Upload Issues
- Check file size (max 100MB)
- Verify video format (mp4, webm, avi, mov, mkv)
- Ensure GridFS is properly initialized

### CORS Issues
- Verify backend CORS configuration
- Check frontend API URL in `.env`

## License

MIT License - feel free to use this project for your portfolio!

## Support

For issues or questions, please create an issue in the repository.
