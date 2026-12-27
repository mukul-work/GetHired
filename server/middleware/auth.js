import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  //to get the bearer token
  const token = req.headers.authorization?.split(" ")[1];
  if (!token)
    return res.status(401).json({ message: "No token, unauthorized" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret_key");
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};
