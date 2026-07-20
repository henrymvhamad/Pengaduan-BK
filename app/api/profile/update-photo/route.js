import { NextResponse } from "next/server";
import connection from "../../../../lib/database";
import fs from "fs";

export async function POST(req) {
  try {
    const form = await req.formData();
    const userId = form.get("userId");
    const file = form.get("foto");

    if (!file || !file.name)
      return NextResponse.json({ error: "Foto tidak valid" }, { status: 400 });

    const fotoName = `${Date.now()}-${file.name}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    fs.writeFileSync(`public/uploads/${fotoName}`, buffer);

    await connection.execute(
      "UPDATE users SET foto = ? WHERE id = ?",
      [fotoName, userId]
    );

    return NextResponse.json({
      message: "Foto berhasil diupdate",
      foto: fotoName,
    });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    return NextResponse.json({ error: "Gagal upload foto" }, { status: 500 });
  }
}
