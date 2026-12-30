require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express=require('express');
const app=express();
const mongoose=require('mongoose');
const PORT=process.env.PORT||5000;
app.use(express.json());
app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next();
});
const trains = [
  {
    trainNumber: "12301",
    trainName: "Rajdhani Express",
    source: "Kolkata",
    destination: "Delhi",
    departureTime: "16:50",
    arrivalTime: "10:00",
    availableSeats: 120,
    fare: 1850
  },
  {
    trainNumber: "12260",
    trainName: "Duronto Express",
    source: "Kolkata",
    destination: "Delhi",
    departureTime: "08:00",
    arrivalTime: "23:30",
    availableSeats: 75,
    fare: 1650
  },
  {
    trainNumber: "12841",
    trainName: "Coromandel Express",
    source: "Kolkata",
    destination: "Chennai",
    departureTime: "15:20",
    arrivalTime: "16:30",
    availableSeats: 90,
    fare: 1400
  }
];
//route 1
app.get("/",(req,res)=>{
    res.json({message:"Welcome to the Travel Booking Website"});

});
//route 2
app.get("/api/trains",(req,res)=>{
const {source,destination}=req.query;
let results=trains;
if(source){
    results=results.filter((train)=>train.source.toLowerCase()===source.toLowerCase());
    }
 if(destination){
    results=results.filter((train)=>train.destination.toLowerCase()===destination.toLowerCase());
    }
    res.json(results);
});
//route 3
app.get("/api/trains/:trainNumber",(req,res)=>{
 const requestedNumber=req.params.trainNumber;
 const foundTrain=trains.find((train)=>train.trainNumber===requestedNumber);
 if(!foundTrain){
    return res.status(404).json({error:"Train not found"});
 }
    res.json(foundTrain);
});
//route 4
app.post("/api/trains",(req,res)=>{
    const newTrain=req.body;
    if(!newTrain.trainNumber || !newTrain.trainName){
        return res.status(400).json({error:"Train number and name are required"});
    }
    trains.push(newTrain);
    res.status(201).json({message:"Train added successfully",train:newTrain});

});
// route 5
app.patch("/api/trains/:trainNumber",(req,res)=>{
    const requestedNumber=req.params.trainNumber;
    const foundTrain=trains.find((train)=>train.trainNumber===requestedNumber);
      if(!foundTrain){
        return res.status(404).json({error:"Train not found"});
      }
      if(req.body.availableSeats!==undefined){
        foundTrain.availableSeats=req.body.availableSeats;
      }
      if(req.body.fare!==undefined){
        foundTrain.fare=req.body.fare;
      }
      res.status(200).json({message:"Train updated successfully",train:foundTrain});
});
// route 6
app.delete("/api/trains/:trainNumber",(req,res)=>{
    const requestedNumber=req.params.trainNumber;
    const trainIndex=trains.findIndex((train)=>train.trainNumber===requestedNumber);
    if(trainIndex==-1){
      return res.status(404).json({error:"Train not found"});
    }
    const removedTrain=trains.splice(trainIndex,1)[0];
    res.status(200).json({message:"Train deleted successfully",train:removedTrain});  
});
async function startServer(){
  try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
    app.listen(PORT,()=>{
      console.log(`Server is running on port ${PORT}`);
    });
  }
  catch(error){
    console.error("Error connecting to MongoDB:",error);
    process.exit(1);
  }
  
}
startServer();