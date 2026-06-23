import express from 'express';
import { registerAdmin, loginAdmin } from '../controllers/adminController.js';

const adminRouter=express.Router();

//Admin Registration Route
adminRouter.post('/register', registerAdmin);   
//Admin Login Route
adminRouter.post('/login', loginAdmin);

export default adminRouter;