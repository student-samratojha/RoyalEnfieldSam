const mongoose = require("mongoose");

const bikeSchema = new mongoose.Schema({
  sName:{type: String},
  name: { type: String, required: true }, // eg. "Royal Enfield Classic 350"
  brand: { type: String, default: "Royal Enfield" },

  // General Info
  description: { type: String },
  price: { type: Number, required: true }, // INR
  mileage: { type: String }, // "35 km/l"
  topSpeed: { type: String }, // "114 km/h"
  fuelType: { type: String }, // "Petrol"
  engine: { type: String }, // "349cc, Air-Oil cooled, BS6"
  transmission: { type: String }, // "5-speed Manual"
  weight: { type: String }, // "195 kg"
  tankCapacity: { type: String }, // "13 L"

  // Dimensions
  dimensions: {
    length: String,
    width: String,
    height: String,
    wheelbase: String,
    groundClearance: String,
    seatHeight: String,
  },

  // Features (array so tum multiple features daal sako)
  features: [String], // ["Dual Channel ABS", "Halogen Headlamp", "Digital-Analog Console"]

  // Media
  images: [String], // Array of image URLs
  video: { type: String }, // YouTube or hosted video link

  // Created date
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Bike", bikeSchema);
