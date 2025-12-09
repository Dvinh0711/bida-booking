import { useNavigate } from "react-router-dom";
import "./Booking.css";
import { useState } from "react";

export default function Booking() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    table: "",
    date: "",
    start: "",
    end: "",
    place: "",
  });

  const [bookings, setBookings] = useState([]); // danh sách đặt
  const [editIndex, setEditIndex] = useState(null);

  // Hiện / ẩn danh sách
  const [showList, setShowList] = useState(false);

  const bidaList = [
    "Bida Diamond Khu E",
    "Bida 999 Xuân Thủy",
    "CLB Bida Trung Kiên",
    "Bida ACB",
    "Bida 368",
    "CLB Bida Phương Nam",
  ];

  // Lưu hoặc cập nhật đặt bàn
  const saveBooking = () => {
    if (!form.place || !form.name || !form.phone || !form.table) {
      alert("Hãy nhập đầy đủ thông tin!");
      return;
    }

    if (editIndex === null) {
      setBookings([...bookings, form]); // thêm mới
    } else {
      const updated = [...bookings];
      updated[editIndex] = form; // sửa
      setBookings(updated);
      setEditIndex(null);
    }

    // reset form
    setForm({
      name: "",
      phone: "",
      table: "",
      date: "",
      start: "",
      end: "",
      place: "",
    });
  };

  // Sửa
  const editBooking = (i) => {
    setForm(bookings[i]);
    setEditIndex(i);
  };

  // Xóa
  const deleteBooking = (i) => {
    setBookings(bookings.filter((_, idx) => idx !== i));
  };

  return (
    <div className="bookingContainer">
      <div className="bookingBox">
        <h2>Đặt bàn bida</h2>

        <select
          value={form.place}
          onChange={(e) => setForm({ ...form, place: e.target.value })}
        >
          <option value="">Chọn quán</option>
          {bidaList.map((b, i) => (
            <option key={i}>{b}</option>
          ))}
        </select>

        <input
          type="text"
          value={form.name}
          placeholder="Tên người đặt"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="text"
          value={form.phone}
          placeholder="Số điện thoại"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <input
          type="number"
          value={form.table}
          placeholder="Số bàn"
          onChange={(e) => setForm({ ...form, table: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <label>Giờ bắt đầu</label>
        <input
          type="time"
          value={form.start}
          onChange={(e) => setForm({ ...form, start: e.target.value })}
        />

        <label>Giờ kết thúc</label>
        <input
          type="time"
          value={form.end}
          onChange={(e) => setForm({ ...form, end: e.target.value })}
        />

        <button onClick={saveBooking}>
          {editIndex === null ? "Lưu đặt bàn" : "Cập nhật"}
        </button>

        <button className="backBtn" onClick={() => nav("/")}>
          ← Quay lại bản đồ
        </button>

        {/* ---------------------- */}
        {/* Nút hiện danh sách */}
        {/* ---------------------- */}
        <button
          className="showListBtn"
          onClick={() => setShowList(!showList)}
          style={{ marginTop: "15px" }}
        >
          {showList ? "Ẩn danh sách đặt bàn" : "Hiện danh sách đặt bàn"}
        </button>

        {/* ---------------------- */}
        {/* DANH SÁCH ĐẶT BÀN */}
        {/* ---------------------- */}
        {showList && (
          <div>
            <h3 style={{ marginTop: "20px" }}>Danh sách đã đặt</h3>

            {bookings.length === 0 && <p>Chưa có đặt bàn nào.</p>}

            {bookings.map((b, i) => (
              <div key={i} className="bookingItem">
                <p>
                  <b>{b.place}</b> – Bàn {b.table}
                  <br />
                  {b.name} ({b.phone})
                  <br />
                  {b.date} | {b.start} → {b.end}
                </p>

                <button onClick={() => editBooking(i)}>Sửa</button>
                <button onClick={() => deleteBooking(i)} className="deleteBtn">
                  Xóa
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
