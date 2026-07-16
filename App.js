require('dotenv').config()



const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors')
const app = express();
connectDB();
app.use(express.json());
app.use(cors({
    origin: "https://authentication-app-ten-cyan.vercel.app", // Aapka live frontend URL
    credentials: true
}));
app.use('/api/auth', require('./routes/authRoute'))

app.listen(process.env.PORT, ()=>{
    console.log(`server running on port ${process.env.PORT}`);
    
})