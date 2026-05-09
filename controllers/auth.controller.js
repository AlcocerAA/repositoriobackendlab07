import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import { User, Role } from "../models/index.js";

dotenv.config();

export const signup = async (req, res) => {
  try {
    const user = await User.create({
      username: req.body.username,
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, 8)
    });

    if (req.body.roles) {
      const roles = await Role.findAll({
        where: {
          name: req.body.roles
        }
      });

      await user.setRoles(roles);
    } else {
      const role = await Role.findOne({
        where: { name: "user" }
      });

      await user.setRoles([role]);
    }

    res.send({
      message: "Usuario registrado correctamente"
    });

  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
};

export const signin = async (req, res) => {
  const user = await User.findOne({
    where: {
      username: req.body.username
    }
  });

  if (!user) {
    return res.status(404).send({
      message: "Usuario no encontrado"
    });
  }

  const passwordIsValid = bcrypt.compareSync(
    req.body.password,
    user.password
  );

  if (!passwordIsValid) {
    return res.status(401).send({
      accessToken: null,
      message: "Password incorrecto"
    });
  }

  const token = jwt.sign(
    { id: user.id },
    process.env.JWT_SECRET,
    {
      expiresIn: 86400
    }
  );

  res.status(200).send({
    id: user.id,
    username: user.username,
    email: user.email,
    accessToken: token
  });
};