import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import multer from "multer";

// Ejecutamos la libreria dotenv
dotenv.config();

// Helper para leer variables (soporta variantes con typos y elimina comillas)
const getEnv = (...keys) =>
  (keys.map(k => process.env[k]).find(v => v !== undefined) || "")
    .replace(/"/g, "")
    .trim();

export const config = {
  JWT: {
    secret: getEnv("JWT_SECRET_KEY"),
  },
  email: {
    user_email: getEnv("USER_EMAIL"),
    user_password: getEnv("USER_PASSWORD"),
  },
  cloudinary: {
    cloud_name: getEnv("CLOUDINARY_CLOUD_NAME", "CLOUDIANRY_CLOUD_NAME"),
    api_key: getEnv("CLOUDINARY_API_KEY", "CLOUDIANRY_SECRET_KEY"),
    api_secret: getEnv("CLOUDINARY_API_SECRET", "CLOUDIANRY_API_SECRET"),
  },
};

// Configurar cloudinary
cloudinary.config({
  cloud_name: config.cloudinary.cloud_name,
  api_key: config.cloudinary.api_key,
  api_secret: config.cloudinary.api_secret,
});

// Multer memory storage
const multerStorage = multer.memoryStorage();
const multerParser = multer({ storage: multerStorage });

// upload.single personalizado que primero parsea con multer y luego sube a Cloudinary
export const upload = {
  single: (fieldName) => {
    const multerSingle = multerParser.single(fieldName);
    return (req, res, next) => {
      multerSingle(req, res, async (err) => {
        if (err) return next(err);
        if (!req.file) return next();
        try {
          // Convertir buffer a data URI (sin streamifier)
          const dataUri = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
          const result = await cloudinary.uploader.upload(dataUri, { folder: "patitas" });
          req.file.path = result.secure_url;
          return next();
        } catch (error) {
          return next(error);
        }
      });
    };
  },
};

export default config;
