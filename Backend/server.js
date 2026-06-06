import express from 'express';
import cors from 'cors';
import { roomRouter } from './Routes/roomRoutes.js';
import userRouter from './Routes/userRouter.js';


const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/rooms', roomRouter);
app.use('/api/users', userRouter); // Fixed variable name

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});
