const {calculateTotalFare}=require("./fareHelper");
const train={
trainNumber: "12301",
trainName: "Rajdhani Express",
source: "Kolkata",
destination: "Delhi",
fare: 1850
};
 const passengers=3;
 const totalAmount=calculateTotalFare(train.fare,passengers);
console.log("Train:", train.trainName, "(" + train.trainNumber + ")");
console.log("Route:", train.source, "->", train.destination);
console.log("Passengers:", passengers);
console.log("Total Fare: ₹" + totalAmount);