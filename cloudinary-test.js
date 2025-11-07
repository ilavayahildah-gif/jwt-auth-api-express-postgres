import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();
(async function () {
  //Configuration
  cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
  });
  //upload an image
  const uploadResult = await cloudinary.uploader
    .upload("istockphoto-2200128716-612x612.webp", {
      public_id: "digital data visualization",
    })
    .catch((error) => {
      console.log(error);
    });
  console.log(uploadResult);

  //optimize delivery by resizing and applying auto-format and auto-quality
  const optimizeUrl = cloudinary.url("digital data visualization", {
    fetch_format: "auto",
    quality: "auto",
  });

  console.log(optimizeUrl);

  //transform the image: auto-crop to square aspect_ratio
  const autoCropUrl = cloudinary.url("digital data visualization", {
    crop: "auto",
    gravity: "auto",
    width: 500,
    height: 500,
  });
  console.log(autoCropUrl);
})();
