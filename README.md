# Backend Task – Pose Extraction API

## Project Description
This project is a backend API that extracts human pose keypoints from images using a pose detection model.  
The extracted keypoints are stored in a MySQL database, and uploaded image metadata is stored in MongoDB.

## Technologies Used
- Node.js
- Express.js
- MySQL
- MongoDB
- MediaPipe Pose
- Multer
- Postman

## API Endpoint
POST /api/extract-pose

## Workflow
1. User uploads an image using Postman.
2. Backend extracts pose keypoints.
3. Keypoints are stored in MySQL.
4. Image metadata is stored in MongoDB.
5. API returns extracted pose keypoints in JSON format.

## Database Dumps
- MySQL dump: db-dump/poseDB.sql
- MongoDB export: db-dump/images.json

## How to Run
1. Install Node.js
2. Run `npm install`
3. Start MySQL and MongoDB
4. Run `node server.js`
5. Test API using Postman
