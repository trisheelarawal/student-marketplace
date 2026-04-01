const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb://test:test123@ac-7iombuj-shard-00-00.cbo0vby.mongodb.net:27017,ac-7iombuj-shard-00-01.cbo0vby.mongodb.net:27017,ac-7iombuj-shard-00-02.cbo0vby.mongodb.net:27017/?ssl=true&replicaSet=atlas-ccirwp-shard-0&authSource=admin&retryWrites=true&w=majority"
    );

    console.log("MongoDB Connected");
  } catch (error) {
    console.error("DB Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;