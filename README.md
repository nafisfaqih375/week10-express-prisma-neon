# Week 10 — Express + Prisma + Neon PostgreSQL

Proyek CRUD lanjutan dari Week 9 bertema **Daftar Buku**, menggunakan Express.js sebagai backend, Prisma ORM (`PrismaClient`) dengan Neon PostgreSQL, serta HTML, CSS, dan Fetch API di frontend.

## Struktur Proyek

```text
week10-express-prisma-neon/
├── .env.example
├── .gitignore
├── package.json
├── prisma/
│   └── schema.prisma
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
└── server.js
```

## Endpoint API

- `GET /api/books` — mengambil seluruh data buku dari PostgreSQL (`orderBy: { id: "asc" }`)
- `POST /api/books` — menambah data buku baru (validasi `title` dan `author` wajib diisi)
- `PUT /api/books/:id` — mengubah data buku berdasarkan `id` (mengembalikan `404` jika tidak ada)
- `DELETE /api/books/:id` — menghapus data buku berdasarkan `id` (mengembalikan `404` jika tidak ada)

## Cara Menjalankan

1. Salin `.env.example` menjadi `.env`, lalu isi `DATABASE_URL` dari Neon PostgreSQL.
2. Jalankan perintah berikut di terminal (jika PowerShell memblokir skrip `.ps1`, pakai `.cmd` atau `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`):

```powershell
npm.cmd install
npx.cmd prisma generate
npx.cmd prisma db push
npm.cmd start
```

3. Buka `http://localhost:3000` di browser.

## Evidence Pengujian & Database

### 1. Perbandingan Database (Before – After)

- **Before (Neon SQL Editor / Prisma Studio):**
  - `![DB Before](docs/db-before.png)`
- **After (Neon SQL Editor / Prisma Studio):**
  - `![DB After](docs/db-after.png)`
- **Ringkasan perubahan:** [isi kondisi awal, ID record yang ditambah/diubah/dihapus, dan kondisi akhir]

### 2. Skenario CRUD

- **GET (Tampilan awal):** `![GET](docs/get.png)`
- **POST (Tambah data via form):** `![POST](docs/post.png)`
- **PUT (Edit data via tombol Edit):** `![PUT](docs/put.png)`
- **DELETE (Hapus data via tombol Hapus):** `![DELETE](docs/delete.png)`

## Catatan Keamanan & Demo

- File `.env` diabaikan oleh `.gitignore` sehingga kredensial Neon tidak ter-upload ke GitHub.
- Saat demo langsung, siapkan tab `http://localhost:3000` dan tab Neon SQL Editor / Prisma Studio agar transisi sebelum–sesudah perubahan data terlihat jelas.
