require('dotenv').config()



const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors');
const { default: mongoose } = require('mongoose');
const app = express();
connectDB();
app.use(express.json());
app.use(cors());
let isConnected = false;

async function connectToMongoDB() {
  // Agar pehle se connected hai, toh dobara connect mat karo
  if (isConnected) {
    console.log("Using existing MongoDB connection");
    return;
  }

  try {
    // process.env.MONGO_URL check karo ki set hai ya nahi
    if (!process.env.MONGO_URL) {
      throw new Error("MONGO_URL environment variable is missing!");
    }

    await mongoose.connect(process.env.MONGO_URL); // Naye Mongoose mein options ki zaroorat nahi hoti
    
    isConnected = true;
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error; // Isko throw karo taaki API crash hone se bache aur error respond kare
  }
}




// Middleware jo har incoming request par MongoDB connection check karega
app.use(async (req, res, next) => {
  try {
    await connectToMongoDB();
    next(); // Agar connect ho gaya toh agle route par bhej do
    app.use('/api/auth', require('./routes/authRoute'))
  } catch (error) {
    console.error("Database connection middleware error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Database connection failed. Please try again." 
    });
  }
});

// Iske NIChE aapke saare routes hone chahiye:
app.post("/api/auth/login", (req, res) => {
  // Ab yahan direct login logic likho, DB connection automatically background mein upar check ho chuka hai!
});



// app.post("/api/auth/login", async (req, res) => {
//   try {
//     // 1. Pehle database connection ensure karo
//     await connectToMongoDB();

//     // 2. Uske baad apna baki login ka code chalao
//     const { email, password } = req.body;
//     // ... aapka baki login logic
    
//   } catch (error) {
//     console.error("Route Error:", error);
//     res.status(500).json({ error: "Database connection failed or Server Error" });
//   }
// });

// app.listen(process.env.PORT, ()=>{
//     console.log(`server running on port ${process.env.PORT}`);
    
// })

module.exports=app