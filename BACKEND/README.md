# RUDRA Backend

This is the backend for the RUDRA project, built with Node.js, Express, and MongoDB Atlas. It includes Cloudinary integration for image uploads.

## Features

- RESTful API for board management
- MongoDB Atlas for data storage
- Cloudinary for image uploads
- Proper folder structure with models, controllers, and routes

## Setup Instructions

1. Clone the repository
2. Navigate to the BACKEND directory
3. Install dependencies:
   ```
   npm install
   ```
4. Create a `.env` file in the root directory with the following variables:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string_here
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   PORT=5000
   ```
5. Start the server:
   ```
   npm run dev
   ```

## API Endpoints

- `GET /api/boards` - Get all board data (columns with cards)
- `POST /api/boards/cards` - Create a new card
- `PUT /api/boards/cards/:id` - Update a card
- `DELETE /api/boards/cards/:id` - Delete a card
- `PUT /api/boards/cards/move` - Move a card between columns
- `POST /api/boards/upload` - Upload an image to Cloudinary

## Folder Structure

```
BACKEND/
├── controllers/       # Request handling logic
├── models/           # MongoDB schemas
├── routes/           # API route definitions
├── middleware/       # Custom middleware
├── config/           # Configuration files
├── utils/            # Utility functions
├── server.js         # Main server file
├── package.json      # Dependencies and scripts
└── .env             # Environment variables
```

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose ODM
- Cloudinary
- Multer (with Cloudinary storage)
- Dotenv for environment variables