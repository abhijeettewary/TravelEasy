const mongoose=require('mongoose');
// station schema
const stationSchema=new mongoose.Schema({
 station: {
    type: String,
    required: true,
    trim: true
 },
 latitude: {
    type: Number,
    required: true
 },
 longitude: {
    type: Number,
    required: true
 }
},
{_id: false}
);
// train schema
const trainSchema=new mongoose.Schema({
 trainNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
 },
 trainName: {
    type: String,
    required: true,
    trim: true
 },
source: {
    type: String,
    required: true,
    trim: true
},
 destination: {
    type: String,
    required: true,
    trim: true
 },
 departureTime: {
    type: String,
    required: true,
 },
    arrivalTime: {
    type: String,
    required: true,
 },
 duration: {
    type: String,
    required: true
 },
    availableSeats: {
    type: Number,
    required: true,
    min: 0
}, 
fare: {
    type: Number,
    required: true,
    min: 0
},
route: {
    type: [stationSchema],
    default: []
}
},
{timestamps: true}
);
 const Train=mongoose.model("Train", trainSchema);
module.exports=Train;
