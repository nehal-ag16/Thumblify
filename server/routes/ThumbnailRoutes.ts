import express from 'express';
import protect from '../middlewares/auth.js';
import { generateThumbnail, deleteThumbnail } from '../controllers/ThumbnailController.js';
const ThumbnailRouter = express.Router();
ThumbnailRouter.post('/generate',protect, generateThumbnail)
ThumbnailRouter.post('/delete/:id',protect, deleteThumbnail)
export default ThumbnailRouter