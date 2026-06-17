import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    //get token form headers

    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "unauthorized, this is a protected route",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (error) {
    res.status(401).json({
      message: "invalid token",
    });
  }
};

export default authMiddleware;
