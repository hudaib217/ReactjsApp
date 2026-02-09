const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const crypto = require('crypto');
const Project = require('../models/Project');
const upload = require('../middleware/upload');
const { getGridfsBucket } = require('../config/db');
const { Readable } = require('stream');

// Helper function to upload file buffer to GridFS
const uploadToGridFS = (buffer, filename, mimetype) => {
  return new Promise((resolve, reject) => {
    const gridfsBucket = getGridfsBucket();
    const readableStream = Readable.from(buffer);

    const uploadStream = gridfsBucket.openUploadStream(filename, {
      contentType: mimetype
    });

    readableStream.pipe(uploadStream)
      .on('error', reject)
      .on('finish', () => {
        resolve({ id: uploadStream.id, filename: uploadStream.filename });
      });
  });
};

// @route   GET /api/projects
// @desc    Get all projects
// @access  Public
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/projects/:id
// @desc    Get single project
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/projects
// @desc    Create a new project with video
// @access  Public
router.post('/', upload.single('video'), async (req, res) => {
  try {
    const { title, description, technologies, githubLink, liveLink } = req.body;

    // Parse technologies if it's a string
    let techArray = technologies;
    if (typeof technologies === 'string') {
      techArray = JSON.parse(technologies);
    }

    const projectData = {
      title,
      description,
      technologies: techArray,
      githubLink,
      liveLink
    };

    // Upload video to GridFS if provided
    if (req.file) {
      const randomName = crypto.randomBytes(16).toString('hex');
      const filename = `${randomName}-${req.file.originalname}`;

      const uploadResult = await uploadToGridFS(
        req.file.buffer,
        filename,
        req.file.mimetype
      );

      projectData.videoId = uploadResult.id;
      projectData.videoFilename = uploadResult.filename;
    }

    const project = new Project(projectData);
    const newProject = await project.save();

    res.status(201).json(newProject);
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/projects/:id
// @desc    Update a project
// @access  Public
router.put('/:id', upload.single('video'), async (req, res) => {
  try {
    const { title, description, technologies, githubLink, liveLink } = req.body;

    // Parse technologies if it's a string
    let techArray = technologies;
    if (typeof technologies === 'string') {
      techArray = JSON.parse(technologies);
    }

    const updateData = {
      title,
      description,
      technologies: techArray,
      githubLink,
      liveLink
    };

    // If new video uploaded, delete old one and add new
    if (req.file) {
      const project = await Project.findById(req.params.id);

      if (project && project.videoId) {
        // Delete old video from GridFS
        const gridfsBucket = getGridfsBucket();
        try {
          await gridfsBucket.delete(project.videoId);
        } catch (err) {
          console.error('Error deleting old video:', err);
        }
      }

      // Upload new video
      const randomName = crypto.randomBytes(16).toString('hex');
      const filename = `${randomName}-${req.file.originalname}`;

      const uploadResult = await uploadToGridFS(
        req.file.buffer,
        filename,
        req.file.mimetype
      );

      updateData.videoId = uploadResult.id;
      updateData.videoFilename = uploadResult.filename;
    }

    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(updatedProject);
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/projects/:id
// @desc    Delete a project and its video
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Delete video from GridFS if exists
    if (project.videoId) {
      const gridfsBucket = getGridfsBucket();
      try {
        await gridfsBucket.delete(project.videoId);
      } catch (err) {
        console.error('Error deleting video:', err);
      }
    }

    await Project.findByIdAndDelete(req.params.id);

    res.json({ message: 'Project and video deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/projects/video/:id
// @desc    Stream video file
// @access  Public
router.get('/video/:id', async (req, res) => {
  try {
    const gridfsBucket = getGridfsBucket();
    const videoId = new mongoose.Types.ObjectId(req.params.id);

    // Check if file exists
    const files = await gridfsBucket.find({ _id: videoId }).toArray();

    if (!files || files.length === 0) {
      return res.status(404).json({ message: 'Video not found' });
    }

    const file = files[0];

    // Set proper headers for video streaming
    res.set('Content-Type', file.contentType || 'video/mp4');
    res.set('Accept-Ranges', 'bytes');
    res.set('Content-Length', file.length);

    // Stream video
    const downloadStream = gridfsBucket.openDownloadStream(videoId);
    downloadStream.pipe(res);

    downloadStream.on('error', (error) => {
      console.error('Error streaming video:', error);
      if (!res.headersSent) {
        res.status(500).json({ message: 'Error streaming video' });
      }
    });

  } catch (error) {
    console.error('Error fetching video:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
