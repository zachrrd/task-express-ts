import { Request, Response } from "express";
import prisma from "../lib/prisma";

// Controller untuk membuat User baru (POST /users)
export const createUser = async (req: Request, res: Response) => {
  try {
   
    const { name, email, password } = req.body;

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password, 
      },
    });

    return res.status(201).json({
      message: "User created successfully!",
      data: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create user!",
      error: error instanceof Error ? error.message : String(error),
    });
  }
};

// Controller untuk mengambil semua User beserta produknya (GET /users)
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
    
      include: {
        products: true, 
      },
    });

    return res.status(200).json({
      message: "Users fetched successfully!",
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch users!",
      error: error instanceof Error ? error.message : String(error),
    });
  }
};