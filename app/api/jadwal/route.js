import connection from "../../../lib/database";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

// ===================================================
// GET — Ambil jadwal (filter guruId)
// ===================================================
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const guruId = searchParams.get("guruId");

    let sql = "SELECT * FROM slots WHERE deleted = 0";
    let params = [];

    if (guruId) {
      sql += " AND guru_id = ?";
      params.push(guruId);
    }

    sql += " ORDER BY tanggal ASC, mulai ASC";

    const [rows] = await connection.execute(sql, params);
    return Response.json(rows);

  } catch (err) {
    console.log("GET /api/jadwal ERROR:", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}



// ===================================================
// POST — Booking Jadwal
// ===================================================
export async function POST(req) {
  try {
    // Ambil user dari session NextAuth
    const session = await getServerSession(authOptions);
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    const userId = session.user.id;

    const body = await req.json();
    const { slotId, kategori, topik, deskripsi } = body;

    if (!slotId) {
      return Response.json({ error: "Slot ID tidak ditemukan" }, { status: 400 });
    }

    // Ambil detail slot untuk mengisi info booking
    const [[slot]] = await connection.execute(
      "SELECT * FROM slots WHERE id = ?",
      [slotId]
    );

    if (!slot) {
      return Response.json({ error: "Slot tidak ditemukan!" }, { status: 404 });
    }

    // Cek kuota
    if (slot.booked >= slot.quota) {
      return Response.json({ error: "Kuota sudah penuh!" }, { status: 400 });
    }

    // Insert booking sesuai struktur tabelmu
    await connection.execute(
      `INSERT INTO bookings 
      (slot_id, user_id, guru_id, kategori, topik, deskripsi, status, hari, tanggal, mulai, selesai)
      VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?)`,
      [
        slotId,
        userId,
        slot.guru_id,        // dari slot yang dipilih
        kategori,
        topik,
        deskripsi,
        slot.hari,
        slot.tanggal,
        slot.mulai,
        slot.selesai
      ]
    );

    // Tambah booked count
    await connection.execute(
      "UPDATE slots SET booked = booked + 1 WHERE id = ?",
      [slotId]
    );

    return Response.json({ message: "Booking berhasil!" });

  } catch (err) {
    console.log("POST /api/jadwal ERROR:", err);
    return Response.json({ error: "Terjadi kesalahan server" }, { status: 500 });
  }
}
