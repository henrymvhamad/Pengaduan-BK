import connection from "../../../../lib/database";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    // Jika belum login → tetap kirim list kosong (tidak error)
    if (!session) {
      return Response.json([], { status: 200 });
    }

    const userId = session.user.id;

    const [rows] = await connection.execute(
      `SELECT 
          bookings.*,
          guru.nama AS guru_nama
       FROM bookings
       JOIN users AS guru ON guru.id = bookings.guru_id
       WHERE bookings.user_id = ?
       ORDER BY bookings.created_at DESC`,
      [userId]
    );

    return Response.json(rows);

  } catch (err) {
    console.log("GET /api/siswa/history ERROR:", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
