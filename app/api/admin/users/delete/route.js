import { NextResponse } from "next/server";
import connection from "../../../../../lib/database";

export async function POST(req) {
  try {
    const form = await req.formData();
    const id = form.get("id");

    await connection.query("DELETE FROM users WHERE id = ?", [id]);

    return NextResponse.redirect(new URL("/admin/users", req.url));

  } catch (err) {
    console.error("DELETE USER ERROR:", err);
    return NextResponse.json({ error: "Gagal hapus user" }, { status: 500 });
  }
}
