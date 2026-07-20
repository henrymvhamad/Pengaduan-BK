import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import connection from "../../../../lib/database";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { oldPassword, newPassword } = body;

    // Ambil data user
    const [rows] = await connection.query(
      "SELECT password FROM users WHERE id = ?",
      [session.user.id]
    );

    const user = rows[0];

    const valid = await bcrypt.compare(oldPassword, user.password);
    if (!valid)
      return NextResponse.json({ error: "Password lama salah" }, { status: 400 });

    const hashed = await bcrypt.hash(newPassword, 10);

    await connection.query(
      "UPDATE users SET password = ? WHERE id = ?",
      [hashed, session.user.id]
    );

    return NextResponse.json({ message: "Password berhasil diubah" });

  } catch (err) {
    console.log(err);
    return NextResponse.json({ error: "Gagal update password" }, { status: 500 });
  }
}
