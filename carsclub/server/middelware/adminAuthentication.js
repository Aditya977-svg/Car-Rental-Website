const jwt = require("jsonwebtoken");
const Admin = require('../models/adminSchema');

const adminAuthentication = async (req, res, next) =>{

    try {
        
        const token = req.cookies.jwtAdmin;
        if (!token) {
  return res.status(401).json({ error: "Token missing" });
}

        const verifyToken = jwt.verify(token, process.env.SECRET_KEY);

        const rootAdmin = await Admin.findOne({_id: verifyToken._id, "tokens.token":token});

        if(!rootAdmin){ throw new Error('Admin not found')}

        req.token = token;
        req.rootAdmin = rootAdmin;
        req.adminID = rootAdmin._id;

        next(); 

    } catch (error) {
        return res.status(401).json({ error: "Unauthorized" });

        console.log(error);
    }
}

module.exports = adminAuthentication
