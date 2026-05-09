import { User, Role } from "../models/index.js";

export const checkDuplicateUsernameOrEmail = async (req, res, next) => {
  const username = await User.findOne({
    where: { username: req.body.username }
  });

  if (username) {
    return res.status(400).send({
      message: "El usuario ya existe"
    });
  }

  const email = await User.findOne({
    where: { email: req.body.email }
  });

  if (email) {
    return res.status(400).send({
      message: "El email ya existe"
    });
  }

  next();
};

export const checkRolesExisted = async (req, res, next) => {
  if (req.body.roles) {
    const roles = ["user", "moderator", "admin"];

    for (let i = 0; i < req.body.roles.length; i++) {
      if (!roles.includes(req.body.roles[i])) {
        return res.status(400).send({
          message: "Rol inválido"
        });
      }
    }
  }

  next();
};