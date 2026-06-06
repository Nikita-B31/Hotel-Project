import mongoose from 'mongoose';

const roomsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    maxcount: {
        type: Number,
        required: true
    },
    phonenumber: {
        type: Number,
        required: true
    },
    rentperday: {
        type: Number,
        required: true
    },
    imageurls: {
        type: [String],
        default: []
    },
    currentbookings: {
        type: [mongoose.Schema.Types.Mixed], // Can be ObjectId or object
        default: []
    },
    type: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const RoomModel = mongoose.model('Room', roomsSchema);


export default RoomModel;
