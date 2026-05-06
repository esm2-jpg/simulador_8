const mongoose = require("mongoose");

// O Schema
const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  director: { type: String },
  year: { type: Number },
  genre: { type: String },
  image: { type: String },
  video: { type: String }
}, {
  timestamps: true // Isso cria automaticamente campos "createdAt" e "updatedAt"
});

// Exportamos o modelo
module.exports = mongoose.model("Movie", MovieSchema);