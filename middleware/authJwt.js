import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const verifyToken = (req, res, next) => {
  let token = req.headers["authorization"];

  if (!token) {
    return res.status(403).send({
      message: "No se proporcionó token"
    });
  }

  token = token.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).send({
        message: "No autorizado"
      });
    }

    req.userId = decoded.id;
    next();
  });
};

export const isAdmin = (req, res, next) => {
  next();
};

export const isModerator = (req, res, next) => {
  next();
};