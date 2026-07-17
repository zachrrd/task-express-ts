import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma";

// Controller untuk membuat User baru (POST /users)
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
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
    next(error);
  }
};

// Controller untuk mengambil semua User beserta produknya (GET /users)
export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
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
    next(error);
  }
};

// Controller untuk melakukan transfer poin antar user (POST /transfer)
export const transferPoint = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { senderId, receiverId, amount } = req.body;

      // Aturan: Sender tidak boleh transfer ke dirinya sendiri
      if (Number(senderId) === Number(receiverId)) {
        throw { statusCode: 400, message: "Sender tidak boleh transfer ke dirinya sendiri" };
      }

      // Cari data sender dan receiver di database
      const sender = await prisma.user.findUnique({ where: { id: Number(senderId) } });
      const receiver = await prisma.user.findUnique({ where: { id: Number(receiverId) } });

      // Aturan: Sender dan Receiver harus terdaftar
      if (!sender || !receiver) {
        throw { statusCode: 404, message: "Sender atau Receiver tidak ditemukan" };
      }

      // Aturan: Poin sender harus mencukupi untuk melakukan transfer
      if (sender.points < Number(amount)) {
        throw { statusCode: 400, message: "Poin sender tidak mencukupi" };
      }

      // Menjalankan transaksi database (ACID)
      await prisma.$transaction([
        prisma.user.update({
          where: { id: Number(senderId) },
          data: { points: { decrement: Number(amount) } }
        }),
        prisma.user.update({
          where: { id: Number(receiverId) },
          data: { points: { increment: Number(amount) } }
        }),
      ]);

      return res.status(200).json({ message: "Transfer Berhasil!" });
    } catch (error) {
      next(error);
    }
};

// Controller untuk mengambil profil user yang sedang login
export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Ambil ID dari token JWT yang sudah di-decode oleh authMiddleware
    const userId = (req as any).user.id;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        profilePicture: true,
        points: true
      }
    });

    if (!user) {
      throw { statusCode: 404, message: "User tidak ditemukan" };
    }

    return res.status(200).json({
      message: "Profile fetched successfully!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};