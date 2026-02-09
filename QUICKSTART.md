# Quick Start Guide

This guide will help you get your portfolio up and running in minutes!

## Prerequisites

Before starting, make sure you have:
- ✅ Node.js installed (v14 or higher)
- ✅ MongoDB installed locally OR MongoDB Atlas account
- ✅ A REST client (Postman, Thunder Client, or Insomnia)

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 2: Start MongoDB

### Option A: Local MongoDB
```bash
# On Windows
net start MongoDB

# On macOS/Linux
sudo systemctl start mongod
```

### Option B: MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `backend/.env` with your connection string

## Step 3: Start the Servers

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
You should see: `Server running on port 5000` and `MongoDB Connected`

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
You should see: `Local: http://localhost:5173/`

## Step 4: Add Sample Data

Open your browser and go to `http://localhost:5173` - you'll see your portfolio, but it will be empty!

### Using Postman/Thunder Client

#### Add a Skill
```http
POST http://localhost:5000/api/skills
Content-Type: application/json

{
  "name": "React",
  "proficiency": 90,
  "category": "Frontend"
}
```

#### Add Education
```http
POST http://localhost:5000/api/education
Content-Type: application/json

{
  "institution": "University Name",
  "degree": "Bachelor of Science",
  "field": "Computer Science",
  "startDate": "2018-09-01",
  "endDate": "2022-06-01",
  "grade": "3.8 GPA"
}
```

#### Add a Project (with video)
```http
POST http://localhost:5000/api/projects
Content-Type: multipart/form-data

Form fields:
- title: My Awesome Project
- description: This is a great project
- technologies: ["React","Node.js","MongoDB"]
- githubLink: https://github.com/username/repo
- liveLink: https://example.com
- video: [select a video file]
```

**Important for Postman:**
- Select "form-data" in the Body tab
- For the `video` field, select "File" type and upload a video
- For `technologies`, use JSON array format: `["React","Node.js"]`

## Step 5: Customize Your Portfolio

### Update Personal Info

1. **Name and Bio** - `frontend/src/components/Hero.jsx`
   ```jsx
   <h1>Your Name</h1>
   <h2>Full Stack Developer</h2>
   <p>Your bio here...</p>
   ```

2. **Contact Information** - `frontend/src/components/Contact.jsx`
   ```jsx
   <p>your.email@example.com</p>
   <p>+1 (555) 123-4567</p>
   <p>Your City, Country</p>
   ```

3. **Social Links** - Update in `Hero.jsx`, `Contact.jsx`, and `Footer.jsx`
   ```jsx
   <a href="https://github.com/yourusername">
   ```

4. **Colors** - `frontend/tailwind.config.js`
   ```js
   primary: '#3b82f6',  // Change this
   secondary: '#1e293b'  // And this
   ```

## Step 6: Test Everything

1. ✅ Navigate between sections using the navbar
2. ✅ Check if skills display correctly
3. ✅ Verify projects show with videos
4. ✅ Test video playback
5. ✅ Submit contact form
6. ✅ Check mobile responsiveness (resize browser)

## Common Issues

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running. Start it using the commands in Step 2.

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
1. Change port in `backend/.env`: `PORT=5001`
2. Update `frontend/.env`: `VITE_API_URL=http://localhost:5001`

### Frontend Shows No Data
**Solution:** Make sure:
1. Backend is running (`http://localhost:5000`)
2. You've added data using API requests
3. No console errors in browser (press F12)

### Video Not Playing
**Solution:**
1. Check video format (mp4, webm, avi, mov)
2. Verify video uploaded successfully (check MongoDB)
3. Clear browser cache
4. Try a different video file

## Next Steps

### Add More Content
- Add 5-10 skills across different categories
- Add 3-5 projects (with videos if possible)
- Add your education history
- Test the contact form

### Prepare for Production
- Get a domain name
- Deploy backend to Railway/Render/Heroku
- Deploy frontend to Vercel/Netlify
- Set up MongoDB Atlas for production
- Add environment variables in hosting platforms

### Optional Enhancements
- Add authentication for admin panel
- Add image upload for skills/projects
- Add resume download feature
- Add blog section
- Add testimonials section
- Add analytics tracking

## Getting Help

If you run into issues:
1. Check the console for errors (Backend: Terminal, Frontend: Browser F12)
2. Verify all services are running (MongoDB, Backend, Frontend)
3. Check the main README.md for detailed documentation
4. Review the sample data in `backend/sampleData.js`

## Success! 🎉

Once everything is working, you should have:
- ✅ A fully functional portfolio website
- ✅ Dynamic skills, projects, and education sections
- ✅ Video playback for projects
- ✅ Working contact form
- ✅ Responsive design on all devices

Now customize it with your own content and make it yours!
