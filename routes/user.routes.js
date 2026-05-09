import express from "express";

import {
  verifyToken
} from "../middleware/authJwt.js";

import {
  allAccess,
  userBoard,
  adminBoard,
  moderatorBoard
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/all", allAccess);
router.get("/user", [verifyToken], userBoard);
router.get("/mod", [verifyToken], moderatorBoard);
router.get("/admin", [verifyToken], adminBoard);

export default router;