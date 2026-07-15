import { Request, Response } from "express";
import prisma from "../lib/prisma";

// Controller untuk membuat produk baru
export const createProduct = async (req: Request, res: Response) => {
  try {
    // 1. Ambil userId juga dari req.body
    const { name, price, description, userId } = req.body;

    // Pastikan userId ada sebelum lanjut (validasi dasar)
    if (!userId) {
      return res.status(400).json({
        message: "userId is required!",
      });
    }

    // 2. Menyimpan data produk baru ke database menggunakan Prisma
    const newProduct = await prisma.product.create({
      data: {
        name: name,
        price: Number(price), // Memastikan price dikonversi menjadi tipe Number
        description: description,
        userId: Number(userId),
      },
    });

    // Mengembalikan respons sukses dengan status 201 (Created)
    return res.status(201).json({
      message: "Product Created!",
      data: newProduct,
    });
  } catch (error) {
    // Menangkap dan mengembalikan error jika proses gagal
    return res.status(500).json({
      message: "Failed to create product!",
      error: error,
    });
  }
};

// Controller untuk mengambil semua data produk
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const { search, minPrice, sortBy, order } = req.query;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    // Mengambil seluruh data produk dari database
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

    // Mengembalikan respons sukses beserta array data produk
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
    // Menangkap error jika gagal mengambil data
    return res.status(500).json({
      message: "Failed to fetch product!",
      error: error,
    });
  }
};

// Controller untuk mengambil satu produk berdasarkan ID
export const getProductById = async (req: Request, res: Response) => {
  try {
    // Mengambil parameter ID dari URL
    const { id } = req.params;

    // Mencari produk yang ID-nya cocok di database
    const product = await prisma.product.findUnique({
      where: {
        id: Number(id), // Konversi ID string dari URL menjadi Number
      },
    });

    // Jika produk tidak ditemukan, kembalikan error 404 (Not Found)
    if (!product) {
      return res.status(404).json({ message: "Product Not Found" });
    }

    // Jika ditemukan, kembalikan data produk tersebut
    return res.status(200).json({
      message: "Product fetched!",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch product!",
      error: error,
    });
  }
};

// Controller untuk memperbarui data produk yang sudah ada
export const updateProduct = async (req: Request, res: Response) => {
  try {
    // Mengambil ID dari URL dan data baru dari body request
    const { id } = req.params;
    const { name, price, description } = req.body;

    // Melakukan update data produk berdasarkan ID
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

    // Mengembalikan respons sukses beserta data yang sudah diperbarui
    return res.status(200).json({
      message: "Product updated successfully!",
      data: updatedProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update product!",
      error: error,
    });
  }
};

// Controller untuk menghapus produk
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    // Mengambil parameter ID dari URL
    const { id } = req.params;

    // Menghapus data produk dari database berdasarkan ID
    await prisma.product.delete({
      where: {
        id: Number(id),
      },
    });

    // Mengembalikan respons sukses tanpa mengembalikan data produk
    return res.status(200).json({
      message: "Product deleted successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete product!",
      error: error,
    });
  }
};
