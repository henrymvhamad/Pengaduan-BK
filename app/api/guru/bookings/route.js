import connection from "../../../../lib/database";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const guruId = session.user.id; // GURU LOGIN

    const [rows] = await connection.execute(
      `SELECT 
        bookings.*, 
        users.nama AS nama_siswa
       FROM bookings
       JOIN users ON users.id = bookings.user_id
       WHERE bookings.guru_id = ?
       ORDER BY bookings.created_at DESC`,
      [guruId]
    );

    return Response.json(rows);

  } catch (err) {
    console.log("GET /api/guru/bookings ERROR:", err);
    return Response.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
