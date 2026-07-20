"use server";

import { redirect } from "next/navigation";
import connection from "./database";
import bcrypt from "bcryptjs";

// REGISTER USER
export async function storeUser(formData) {
  const nomor_induk = formData.get("nomor_induk"); // nisn / nuptk / adminid
  const nama = formData.get("nama");               // username
  const role = formData.get("role");
  const kelas = formData.get("kelas") || null;

  const passwordPlain = formData.get("password");
  const password = bcrypt.hashSync(passwordPlain, 10);

  await connection.execute(
    `INSERT INTO users (nomor_induk, nama, role, kelas, password)
     VALUES (?, ?, ?, ?, ?)`,
    [nomor_induk, nama, role, kelas, password]
  );

  redirect("/login");
}


// LOGIN — pakai nomor_induk
export async function getUserByIdentifier(identifier) {
  const [rows] = await connection.execute(
    `SELECT * FROM users 
     WHERE nomor_induk = ?
     LIMIT 1`,
    [identifier]
  );

  if (!rows.length) return null;
  return rows[0];
}
