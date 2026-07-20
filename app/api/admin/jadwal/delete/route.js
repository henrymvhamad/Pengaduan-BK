import connection from "../../../../../lib/database";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const form = await req.formData();
    const id = form.get("id");

    await connection.execute(
      "UPDATE slots SET deleted = 1 WHERE id = ?",
      [id]
    );

    return NextResponse.redirect(new URL("/admin/jadwal", req.url));

  } catch (err) {
    return NextResponse.json(
      { message: "Gagal menghapus jadwal" },
      { status: 500 }
    );
  }
}
