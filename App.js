require('dotenv').config()



const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors');
const { default: mongoose } = require('mongoose');
const app = express();
connectDB();
app.use(express.json());
app.use(cors());
let isConnected=false;
async function connectToMongoDB() {
try{
    await mongoose.connect(process.env.MONGO_URL,{
        useNewUrlparser:true,
        useUnifiedTopology:true
    });
    isConnected=true;
    console.log("connect to mongodb");
    
}catch(error){
    console.error("error contect to mongodb",error);
    
}    
}


app.use((req,res,next)=>{
    if(isConnected){
        connectToMongoDB();
    }
    next();
})

app.use('/api/auth', require('./routes/authRoute'))


// app.listen(process.env.PORT, ()=>{
//     console.log(`server running on port ${process.env.PORT}`);
    
// })
module.exports=app