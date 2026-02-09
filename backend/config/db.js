const mongoose = require('mongoose');

let gridfsBucket;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Initialize GridFS Bucket
    gridfsBucket = new mongoose.mongo.GridFSBucket(conn.connection.db, {
      bucketName: 'videos'
    });

    console.log('GridFS initialized');

  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const getGridfsBucket = () => gridfsBucket;

module.exports = { connectDB, getGridfsBucket };
