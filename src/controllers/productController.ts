import { NextFunction, Request, Response } from "express";
import prisma from "../lib/prisma";

// Controller untuk membuat produk baru
export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, price, description } = req.body;
    const userId = (req as any).user.id;
    const image = req.file ? req.file.filename : null;

    // Validasi dasar menggunakan throw
    if (!userId) {
      throw { statusCode: 400, message: "userId is required!" };
    }

    const newProduct = await prisma.product.create({
      data: {
        name: name,
        price: Number(price), 
        description: description,
        userId: Number(userId),
        image,
      },
    });

    return res.status(201).json({
      message: "Product Created!",
      data: newProduct,
    });
  } catch (error) {
    // Dilempar ke Global Error Handler
    next(error);
  }
};

// Controller untuk mengambil semua data produk
export const getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search, minPrice, sortBy, order } = req.query;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const products = await prisma.product.findMany({
      where: {
        name: {
          contains: search as string,
          mode: "insensitive",
        },
        price: {
          gte: minPrice ? Number(minPrice) : 0,
        },
      },
      take: limit,
      skip: skip,
      orderBy: {
        [sortBy ? String(sortBy) : "createdAt"]: order ? String(order) : "desc",
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    const totalData = await prisma.product.count();

    return res.status(200).json({
      message: "Product fetched successfully!",
      meta: {
        current_page: page,
        limit: limit,
        total_data: totalData,
        total_page: Math.ceil(totalData / limit),
      },
      data: products,
    });
  } catch (error) {
    // Dilempar ke Global Error Handler
    next(error);
  }
};

// Controller untuk mengambil satu produk berdasarkan ID
export const getProductById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: {
        id: Number(id),
      },
    });

    // Jika produk tidak ditemukan, lemparkan error 404
    if (!product) {
      throw { statusCode: 404, message: "Product Not Found" };
    }

    return res.status(200).json({
      message: "Product fetched!",
      data: product,
    });
  } catch (error) {
    // Dilempar ke Global Error Handler
    next(error);
  }
};

// Controller untuk memperbarui data produk yang sudah ada
export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { name, price, description } = req.body;

    const updatedProduct = await prisma.product.update({
      where: {
        id: Number(id),
      },
      data: {
        name,
        price: Number(price),
        description,
      },
    });

    return res.status(200).json({
      message: "Product updated successfully!",
      data: updatedProduct,
    });
  } catch (error) {
    // Dilempar ke Global Error Handler
    next(error);
  }
};

// Controller untuk menghapus produk
export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    await prisma.product.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      message: "Product deleted successfully!",
    });
  } catch (error) {
    // Dilempar ke Global Error Handler
    next(error);
  }
};