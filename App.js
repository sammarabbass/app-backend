require('dotenv').config()



const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors')
const app = express();
connectDB();
app.use(express.json());

app.use(cors({
  origin: [
    'https://authentication-1zz3c88jc-sammarabbass-projects.vercel.app', // Aapka frontend domain
    'https://authentication-app-ten-cyan.vercel.app'                     // Aapka dusra frontend domain
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use('/api/auth', require('./routes/authRoute'))

app.listen(process.env.PORT, ()=>{
    console.log(`server running on port ${process.env.PORT}`);
    
})