# Tugas Bab 9 - NestJS Dasar + Struktur MVC (Resource Students)

## Deskripsi Proyek
Proyek ini merupakan implementasi fondasi backend menggunakan framework **NestJS** dengan arsitektur **MVC** untuk mengelola data mahasiswa (`students`). Aplikasi ini menerapkan operasi CRUD lengkap berbasis data array di memori, validasi input menggunakan DTO dan `ValidationPipe`, serta penanganan error menggunakan `NotFoundException`.

**Nama:** I Gede Putu Artha Jaya Winangun  
**Kelas:** SE-07-01  

---

## Fitur Utama
- **Resource `students`** dengan atribut: `id`, `name`, `email`, dan `major`.
- **CRUD Lengkap** menggunakan penyimpanan data array.
- **DTO & ValidationPipe**:
  - `name`: wajib diisi, minimal 3 karakter.
  - `email`: wajib format email yang valid.
- **Exception Handling**: melempar `NotFoundException` (HTTP 404) ketika `id` tidak ditemukan.

---