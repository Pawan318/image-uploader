# 🖼️ Image Uploader

A full-stack image uploading application built using **Node.js, Express.js, MongoDB, Multer, and Cloudinary**.

This project allows users to select or drag-and-drop an image, preview it before uploading, upload it to Cloudinary, and store the uploaded image information in MongoDB.

---

## 📸 Project Preview

<!-- Add your project screenshot here -->

<img width="1907" height="877" alt="image" src="https://github.com/user-attachments/assets/0c805257-6264-4c77-b54b-59844fe4cd98" />
<img width="1903" height="880" alt="image" src="https://github.com/user-attachments/assets/88c0c767-9e5e-412d-a7a1-cd9dd37aae58" />

<img width="1919" height="874" alt="image" src="https://github.com/user-attachments/assets/9eba057c-d462-4ce6-bfce-4278051b6e1e" />





---

## 🚀 Features

- 📤 Upload images from the browser
- 🖱️ Drag and drop image upload
- 👀 Image preview before uploading
- 📁 File name and file size display
- ❌ Remove selected image before upload
- ☁️ Upload images to Cloudinary
- 🔗 Get the secure Cloudinary image URL
- 💾 Store image information in MongoDB
- 🎨 Responsive and modern UI
- ⚡ Express.js backend
- 📦 Multer for handling multipart/form-data
- 🔐 Environment variables for sensitive credentials

---

## 🛠️ Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript
- EJS

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### File Upload

- Multer

### Cloud Storage

- Cloudinary

### Development Tools

- Git
- GitHub
- Nodemon
- VS Code

---

## 🏗️ Project Architecture

The application follows a simple full-stack architecture:

```text
Lecture_17_Project_2/
│
├── public/
│   └── uploads/
│       └── # Temporary uploaded files
│
├── views/
│   └── index.ejs
│       └── Main frontend page
│
├── .env
│   └── Environment variables
│
├── .gitignore
│   └── Files and folders ignored by Git
│
├── package.json
│   └── Project dependencies and scripts
│
├── package-lock.json
│   └── Dependency lock file
│
├── server.js
│   └── Main Express server
│
└── README.md
    └── Project documentation
