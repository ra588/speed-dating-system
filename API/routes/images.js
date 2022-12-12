import { Router } from 'express';
import upload from '../services/file-upload.js';
//const upload = require('../services/file-upload')
const router = Router();

const singleUpload = upload.single('image')
router.route("").post(function(req, res) {
    singleUpload(req, res, function(err) {
        return res.json({'imageUrl': "test"})
    })
})


export default router;