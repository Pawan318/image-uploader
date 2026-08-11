import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import multer from "multer";
import path from "path";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();

const app = express();


// ========================================
// Cloudinary Configuration
// ========================================

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});


// ========================================
// Check Cloudinary Configuration
// ========================================

console.log({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  secret_loaded: !!process.env.CLOUDINARY_API_SECRET
});


// ========================================
// Serve Public Folder
// ========================================

app.use(express.static("public"));


// ========================================
// MongoDB Schema
// ========================================

const imageSchema = new mongoose.Schema({

  filename: {
    type: String,
    required: true
  },

  public_id: {
    type: String,
    required: true
  },

  imgUrl: {
    type: String,
    required: true
  }

});


// ========================================
// MongoDB Model
// ========================================

const File = mongoose.model("cloudinary", imageSchema);


// ========================================
// MongoDB Connection
// ========================================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {

    console.log("MongoDB connected >>>");

    app.listen(1000, () => {
      console.log("Server is running on port 1000");
    });

  })
  .catch((err) => {

    console.log("MongoDB Error:", err);

  });


// ========================================
// Home Route
// ========================================

app.get("/", (req, res) => {

  res.render("index.ejs", {
    url: null
  });

});


// ========================================
// Multer Storage
// ========================================

const storage = multer.diskStorage({

  destination: "./public/uploads",

  filename: function (req, file, cb) {

    const uniqueSuffix =
      Date.now() + path.extname(file.originalname);

    cb(
      null,
      file.fieldname + "-" + uniqueSuffix
    );

  }

});


// ========================================
// Multer Upload
// ========================================

const upload = multer({
  storage: storage
});


// ========================================
// Upload Route
// ========================================

app.post(
  "/upload",
  upload.single("file"),
  async (req, res) => {

    try {

      // Check if file exists
      if (!req.file) {

        return res
          .status(400)
          .send("Please select an image");

      }


      // ========================================
      // Multer File
      // ========================================

      console.log("File received:");

      console.log(req.file);


      // ========================================
      // Upload Image to Cloudinary
      // ========================================

      const cloudinaryRes =
        await cloudinary.uploader.upload(
          req.file.path,
          {
            folder: "Node_js_Mystry_course"
          }
        );


      console.log(
        "Cloudinary Upload Successful"
      );


      console.log(
        "Cloudinary URL:",
        cloudinaryRes.secure_url
      );


      // ========================================
      // Save Image Information in MongoDB
      // ========================================

      const db = await File.create({

        filename: req.file.originalname,

        public_id: cloudinaryRes.public_id,

        imgUrl: cloudinaryRes.secure_url

      });


      console.log(
        "Image saved in MongoDB:"
      );

      console.log(db);


      // ========================================
      // Render EJS
      // ========================================

      res.render("index.ejs", {

        url: cloudinaryRes.secure_url

      });

    }

    catch (error) {

      console.log(
        "Upload Error:",
        error
      );

      res
        .status(500)
        .send("Image upload failed");

    }

  }
);