// import jwt from "jsonwebtoken";

// export const authMiddleware = (req, res, next) => {
//   const token = req.headers.authorization;

//   if (!token)
//     return res.json({ success: false, msg: "No token provided" });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET,);
//     req.user = decoded;
//     console.log("Decoded token:", decoded);
//     next();
//   } catch (error) {
//     return res.json({ success: false, msg: "Invalid token" });
//   }
// };

import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ success: false, msg: "No token provided" });

  // Extract token after "Bearer "
  const token = authHeader.split(" ")[1];

  if (!token)
    return res.status(401).json({ success: false, msg: "Invalid token format" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;   // <-- now ID will come here
    console.log("Decoded token:", decoded);
    next();
  } catch (error) {
    console.log("JWT Error:", error);
    return res.status(401).json({ success: false, msg: "Invalid token" });
  }
};

