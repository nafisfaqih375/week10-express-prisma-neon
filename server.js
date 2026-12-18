require("dotenv").config();
const express = require("express");
const path = require("path");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// GET: ambil semua data dari PostgreSQL
app.get("/api/books", async (req, res) => {
  try {
    const books = await prisma.book.findMany({
      orderBy: { id: "asc" }
    });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data buku" });
  }
});

// POST: tambah data baru
app.post("/api/books", async (req, res) => {
  const title = (req.body.title || "").trim();
  const author = (req.body.author || "").trim();

  if (!title || !author) {
    return res.status(400).json({ message: "Judul dan penulis wajib diisi" });
  }

  try {
    const created = await prisma.book.create({
      data: { title, author }
    });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: "Gagal menambah data buku" });
  }
});

// PUT: ubah data berdasarkan id
app.put("/api/books/:id", async (req, res) => {
  const id = Number(req.params.id);
  const title = (req.body.title || "").trim();
  const author = (req.body.author || "").trim();

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "ID tidak valid" });
  }
  if (!title || !author) {
    return res.status(400).json({ message: "Judul dan penulis wajib diisi" });
  }

  try {
    const updated = await prisma.book.update({
      where: { id },
      data: { title, author }
    });
    res.json(updated);
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Buku tidak ditemukan" });
    }
    res.status(500).json({ message: "Gagal mengubah data buku" });
  }
});

// DELETE: hapus data berdasarkan id
app.delete("/api/books/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "ID tidak valid" });
  }

  try {
    await prisma.book.delete({
      where: { id }
    });
    res.json({ message: "Buku berhasil dihapus" });
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Buku tidak ditemukan" });
    }
    res.status(500).json({ message: "Gagal menghapus data buku" });
  }
});

app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
