 <div align="center">

<a href="YOUR_MEDIUM_URL" target="_blank">
  <img src="https://raw.githubusercontent.com/Rozuwan/Margin/main/client/src/assets/favicon.jpeg" width="90" alt="Margin Logo" />
</a>

<h1>Margin</h1>

<p>Live Link: Coming Soon!</p>

<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
<img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
<img src="https://img.shields.io/badge/ImageKit-000000?style=for-the-badge&logo=imagekit&logoColor=white" alt="ImageKit" />
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />

<br/>
<br/>

<img src="./client/public/image.png" width="95%" alt="Margin Application Preview" />

</div>

## Overview

**Margin** is a Pinterest-inspired image gallery developed as my first full-stack MERN project. It explores the integration of frontend and backend technologies through a straightforward image management workflow.

The application allows users to upload images with captions, browse a dynamically generated gallery, view individual posts, and delete existing content through a grid-based interface.

The project focuses on the fundamentals of full-stack development, including RESTful API communication, database persistence, file handling, and third-party cloud service integration.

## Features

- **Image Upload:** Upload images with accompanying captions.
- **Dynamic Gallery:** Retrieve and display uploaded images in a Pinterest-inspired grid layout.
- **Post Details:** View individual images alongside their descriptions.
- **Post Deletion:** Remove existing posts and their associated hosted images.
- **Cloud Image Hosting:** Store and deliver uploaded images through ImageKit.
- **Database Persistence:** Maintain post information and image references using MongoDB.

## Technical Implementation

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| HTTP Client | Axios |
| Image Hosting | ImageKit |
| Styling | Tailwind CSS |

### API Operations

The application implements three HTTP methods for managing image posts:

| Method | Operation | Purpose |
|---|---|---|
| GET | Read | Retrieve existing posts |
| POST | Create | Upload and create a new post |
| DELETE | Delete | Remove an existing post |

The current implementation covers the create, read, and delete operations. PUT and PATCH are not currently implemented.

### Application Architecture

Margin follows a client-server architecture in which each layer has a distinct responsibility:

1. **React Client:** Manages the user interface, image submissions, application state, and dynamic content rendering.
2. **Express Server:** Handles incoming HTTP requests and coordinates application operations.
3. **MongoDB:** Persists post metadata, including captions and ImageKit references.
4. **ImageKit:** Provides external image storage and hosted image delivery.

## Image Storage Workflow

Margin uses ImageKit to separate file storage from application data persistence.

1. The user submits an image and caption through the React interface.
2. The Express backend receives the uploaded file.
3. The backend uploads the image to ImageKit.
4. ImageKit stores the image and returns its hosted URL and file identifier.
5. MongoDB stores the image URL, file identifier, and caption.
6. The frontend retrieves the post data and renders images directly from their ImageKit URLs.

**Storage Architecture**

- **ImageKit:** Stores the actual image files and handles image delivery.
- **MongoDB:** Stores image references and associated post metadata.

When a post is deleted, the backend also handles the corresponding ImageKit file deletion, keeping the external image storage and database records consistent.

## What I Learned

Developing Margin provided practical experience with several full-stack development concepts:

- **MERN Stack Integration:** Understanding how frontend, backend, and database layers interact within a full-stack application.
- **RESTful API Development:** Implementing HTTP methods and understanding resource-based operations.
- **Client-Server Communication:** Handling asynchronous HTTP requests and responses using Axios.
- **File Upload Handling:** Processing uploaded files and integrating external image storage.
- **Database Persistence:** Managing application data and document operations using MongoDB.
- **React State Management:** Managing fetched data and synchronizing UI updates with backend operations.
- **Component-Based Development:** Structuring the frontend using reusable React components.
- **Dynamic Rendering:** Generating interface elements from database-driven content.

Margin provided a practical foundation in full-stack application development, particularly in understanding how frontend interactions translate into backend operations and persistent data changes.

## Getting Started

Follow these instructions to set up and run Margin locally.

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm
- [MongoDB](https://www.mongodb.com/) instance or MongoDB Atlas account
- [ImageKit](https://imagekit.io/) account with API credentials

### Installation

**1. Clone the repository**

```bash
git clone <repository-url>
cd Margin
```

**2. Install backend dependencies**

```bash
cd server
npm install
```

**3. Install frontend dependencies**

```bash
cd ../client
npm install
```

### Environment Configuration

Create a `.env` file inside the `server/` directory.

```env
MONGODB_URL=your_mongodb_connection_string

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Ensure that the environment variable names match those referenced in the backend configuration.

### Running the Application

**Start the backend**

```bash
cd server
node server.js
```

**Start the frontend**

Open a separate terminal:

```bash
cd client
npm run dev
```

### Local URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3000 |

*The frontend URL assumes the default Vite development port.*

## Project Structure

```text
Margin/
│
├── client/                     # React frontend (Vite)
│   ├── public/                 # Static assets (preview image, grain texture)
│   └── src/
│       ├── assets/             # App images (favicon)
│       ├── components/         # Shared UI components
│       │   └── ui/             # Reusable primitives (Button, Card, Input)
│       ├── pages/              # Page views (Feed, UploadContent)
│       ├── App.jsx             # Root component and routes
│       ├── main.jsx            # React entry point
│       └── index.css           # Global / Tailwind styles
│
├── server/                     # Express backend
│   ├── server.js               # Server entry point (env, DB, listen)
│   └── src/
│       ├── app.js              # Express app and API routes
│       ├── database/           # MongoDB connection (db.js)
│       ├── models/             # Mongoose schemas (post.model.js)
│       └── services/           # ImageKit upload/delete logic (storage.service.js)
│
└── README.md
```