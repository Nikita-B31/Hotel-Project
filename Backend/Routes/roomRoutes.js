import express from 'express'
import connectDB from '../db.js';
import RoomModel from '../Model/roomModel.js';

const roomRouter = express.Router();


roomRouter.get('/getallrooms',async (req,res) => {
    await connectDB();

    try {
        const rooms = await RoomModel.find();
        console.log('Fetched Rooms:', rooms); 
        res.json(rooms)

    } catch (error) {
        console.error('Error fetching rooms:', error.message);
    }
});

roomRouter.post('/getallroombyid',async (req,res) => {
    await connectDB();
    const roomid = req.body.roomid

    try {
        const rooms = await RoomModel.findOne({_id : roomid});
        console.log('Fetched Rooms:', rooms);
        res.json(rooms)

    } catch (error) {
        console.error('Error fetching rooms:', error.message);
    }
});

export {roomRouter}