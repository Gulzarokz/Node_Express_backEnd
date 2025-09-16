import express from 'express';
import { login, register } from '../controller/user.js';
const router = express.Router();



router.route("/Register").post(register)
router.route("/login").post(login)

export default router;