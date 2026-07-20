import { NextResponse } from "next/server";
import connection from "../../../../../lib/database";
import bcrypt from "bcryptjs";
import fs from "fs";

export async function POST(req) {
  try {
    const form = await req.formData();

    const nomor_induk = form.get("nomor_induk");  // nisn / nuptk / adminid
    const nama = form.get("nama");                // username
    const role = form.get("role");
    const kelas = form.get("kelas");
    const file = form.get("foto");

    // -----------------------------------
    //  PASSWORD DEFAULT BERDASARKAN ROLE
    // -----------------------------------
    let defaultPassword = "siswa123"; // default untuk murid

    if (role === "guru") {
      defaultPassword = "guru1234";
    } else if (role === "admin") {
      defaultPassword = "admin123";
    }

    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    // -----------------------------------
    //  UPLOAD FOTO (JIKA ADA)
    // -----------------------------------
    let fotoName = null;

    if (file && file.name) {
      fotoName = `${Date.now()}-${file.name}`;
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // simpan ke folder public/uploads
      fs.writeFileSync(`public/uploads/${fotoName}`, buffer);
    }

    //  SIMPAN KE DATABASE
        await connection.query(
      `INSERT INTO users (nomor_induk, nama, role, kelas, foto, password)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nomor_induk, nama, role, kelas, fotoName, hashedPassword]
    );

    // redirect kembali ke halaman admin/users
    return NextResponse.redirect(new URL("/admin/users", req.url));

  } catch (err) {
    console.error("CREATE USER ERROR:", err);
    return NextResponse.json(
      { error: "Gagal tambah user" },
      { status: 500 }
    );
  }
}
