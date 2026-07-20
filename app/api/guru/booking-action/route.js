import connection from "../../../../lib/database";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const guruId = session.user.id;
    const { bookingId, action } = await req.json();

    if (!bookingId || !action) {
      return Response.json({ error: "Invalid request" }, { status: 400 });
    }

    if (!["approved", "rejected"].includes(action)) {
      return Response.json({ error: "Invalid action" }, { status: 400 });
    }

    // Validasi booking adalah milik guru yang login
    const [[booking]] = await connection.execute(
      "SELECT * FROM bookings WHERE id = ? AND guru_id = ?",
      [bookingId, guruId]
    );

    if (!booking) {
      return Response.json(
        { error: "Booking tidak ditemukan atau bukan milik Anda" },
        { status: 404 }
      );
    }

    // Update status booking
    await connection.execute(
      "UPDATE bookings SET status = ? WHERE id = ?",
      [action, bookingId]
    );

    return Response.json({ message: "Status updated" });

  } catch (err) {
    console.log("POST /api/guru/booking-action ERROR:", err);
    return Response.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
