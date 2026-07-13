import { Request, Response } from "express";

export const getHello = (req: Request, res: Response) => {
  return res.json({ message: "Halo! Selamat datang di server saya." });
};

export const getProfileByName = (req: Request, res: Response) => {
  const { name } = req.params;
  return res.json({ message: `Menampilkan data profil untuk: ${name}` });
};

export const postLogin = (req: Request, res: Response) => {
  const { username, password } = req.body;
  return res.json({
    message: "Data login diterima!",
    username: username,
  });
};
