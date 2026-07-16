const jwt=require('jsonwebtoken')
exports.protect = (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Attach user data to request
            req.user = decoded; 
            
            return next();
        } catch (error) {
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
            req.user = decoded; 
            
            return next();
};

    exports.getAdmin=(req,res,next)=>{
if(req.user.role!=="admin"){
    return res.status(403).json({message:"admin only"})
}
};
    
