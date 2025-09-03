import jwt from 'jsonwebtoken';

export function authenticateToken(req, res, next){
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if(!token){
        return res.status(401).json({message: "Access Denied"});
    }

    try{
        const decoded = jwt.verify(token, process.env.jwtToken);
        req.user = decoded;
        next();
    }
    catch(error){
        res.status(403).json({message: "Invalid Token"});
    }

}