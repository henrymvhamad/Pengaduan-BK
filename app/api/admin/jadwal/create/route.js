import connection from "../../../../../lib/database";
import { redirect } from "next/navigation";

export async function POST(req) {
  const form = await req.formData();

  const guru_id = form.get("guru_id");  // ⬅️ tambahkan
  const hari = form.get("hari");
  const tanggal = form.get("tanggal");
  const mulai = form.get("mulai");
  const selesai = form.get("selesai");
  const quota = form.get("quota");

  await connection.execute(
    "INSERT INTO slots (guru_id, hari, tanggal, mulai, selesai, quota, booked, deleted) VALUES (?, ?, ?, ?, ?, ?, 0, 0)",
    [guru_id, hari, tanggal, mulai, selesai, quota]
  );

  redirect("/admin/jadwal");
}
