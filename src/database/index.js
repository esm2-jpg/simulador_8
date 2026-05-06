const mongoose = require("mongoose");

async function connect() {
  try {
    
    await mongoose.connect('mongodb+srv://esm2_db_user:d7UD7BMpXUHuu3Ep@cluster0.hjykpaf.mongodb.net/simulador8?retryWrites=true&w=majority');
    
    console.log("✅ Conectado ao MongoDB com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao conectar ao MongoDB:", error);
  }
}

module.exports = { connect };