import { Prisma } from "@prisma/client";
import prisma from "../lib/prismaClient.js";
import bcrypt from 'bcryptjs';
import { generateAccessToken } from "../utils/jwt.js";

export const register = async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      firstname,
      lastname,
      phonenumber,
      geolocation,
      address,
      afm
    } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        firstname,
        lastname,
        phonenumber,
        geolocation,
        address,
        afm
      }
    });

    const accessToken = generateAccessToken(user);

    await prisma.refreshToken.create({
      data: { token: refreshToken, userId: user.id }
    });

    //return in JSON
    res.status(201).json({user,accessToken});

  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        // P2002 = unique failed
        return res.status(409).json({
          error: `Duplicate value for field(s): ${error.meta.target.join(", ")}`
        });
      }
    }
    console.error("Error registering user:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const accessToken = generateAccessToken(user);

    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      },
      accessToken
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export const logout = async (req, res) => {
  try {
    const userId = req.user.id;

    res.json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ error: "Server error" });
  }
};