import express from 'express';
import dotenv from 'dotenv';
import bodyparser from 'body-parser';
import userRoute from './routes/user.js';

dotenv.config();
const app = express();
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({extended: true}))
app.use("/api/v1/user",userRoute);

const PORT = process.env.PORT || 8000;




app.listen(3000, () =>{
      console.log(`Server is running on port ${PORT}`);
      
})