
const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


// Sigup
exports.signUp = async (req,res)=>{
    try{
        const {email, password,role} = req.body
        let user = await User.findOne({email});
        const salt = await bcrypt.genSalt(10)
        const hashedPassword= await bcrypt.hash(password,salt)
        if(user){
            return res.status(400).json({message:'User already exist'})
        }
        user = new User({email,password:hashedPassword,role})
        await user.save()
        res.json({message:'Sigup Successfully', user})
    }catch(err){
        res.status(500).json({error:err.messsage})
    }
}

// login
exports.login = async(req,res)=>{
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        
        
        
        if(!user){
            return res.status(401).json({message:'user does not exist'})
        }
        const isMatch= await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({message:"invalid password"})
        }

            
        const token=jwt.sign(
            {id:user.id,
                role:user.role
            },
            process.env.JWT_SECRET,
            {expiresIn:"7d"},
            
        )


        res.json({ token, user: {
    id: user._id,
    email: user.email,
    role:user.role
  },})
    }catch(err){
        res.status(500).json({error:err.message})
        console.log(err);
        
    }

    
}



exports.getProfile=async(req,res)=>{
    res.json({message:"User profile", user:req.user})
}

exports.roleCheck= async (req,res)=>{
    res.json({message:"ADmin Dashboard"})
}

exports.changePassword = async (req,res) =>{
    try{
        const {oldPassword, newPassword} = req.body;

        // get user
        const user = await User.findById(req.user.id);
        if(!user){
            return res.status(404).json({message:"User not found"})
        }

        // comparing old password with new password
        const isMatch  = await bcrypt.compare(oldPassword,user.password);
        if(!isMatch){
            return  res.status(400).json({message:"old password is incorrect"})
        }

        //validation of the password
        if(!newPassword || newPassword.length < 6){
            return res.status(400).json({message:"password must be atlest 6 characters"})
        }
        // hashing the password
        const salt = await bcrypt.genSalt(10)
        const hashedpassword = await bcrypt.hash(newPassword, salt)


        // updating the password
        user.password = hashedpassword;
        await user.save();
        res.json({message:"Password change successfully"})

    }catch{ 
        res.status(500).json({error:err.message})
    }
}

