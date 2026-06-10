import {Router} from "express"
import multer from "multer"

import {uploadFile} from "../controllers/uploadController.js"

const router = Router();

const storage = multer.memoryStorage()

const upload = multer({
    storage,
})

router.route("/upload").post(upload.array("images",2), uploadFile)

export default router