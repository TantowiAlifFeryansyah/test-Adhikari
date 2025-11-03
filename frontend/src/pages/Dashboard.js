import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [contents, setContents] = useState([]);
  const [profile, setProfile] = useState({ full_name: "Juliana" });
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ title: "", body: "", status: "draft" });
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    fetchContents();
  }, [refresh]);

  const fetchContents = async (q = "") => {
    try {
      const res = await api.get(`/contents?q=${q}&limit=99&page=1`);
      setContents(res.data.items || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchContents(value);
  };

  const openDetail = async (id) => {
    try {
      const res = await api.get(`/contents/${id}`);
      setSelected(res.data.item);
      setForm({
        title: res.data.item.title,
        body: res.data.item.body,
        status: res.data.item.status,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async () => {
    try {
      await api.post("/contents", form);
      alert("Konten berhasil dibuat");
      setForm({ title: "", body: "", status: "draft" });
      setRefresh((r) => r + 1);
    } catch (err) {
      alert("Gagal membuat konten");
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/contents/${selected.id}`, form);
      alert("Konten berhasil diupdate");
      setSelected(null);
      setRefresh((r) => r + 1);
    } catch (err) {
      alert("Gagal update konten");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus konten ini?")) return;
    try {
      await api.delete(`/contents/${id}`);
      alert("Konten berhasil dihapus");
      setSelected(null);
      setRefresh((r) => r + 1);
    } catch (err) {
      alert("Gagal menghapus konten");
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="app-shell">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          <img
            src="/assets/placeholder1.txt"
            alt="logo"
            style={{
              width: 36,
              height: 36,
              background: "#fff",
              borderRadius: 18,
            }}
          />{" "}
          <span>adhivasindo</span>
        </div>
        <div style={{ marginTop: 22 }}>
          <div className="menu-item active">Dashboard</div>
          <div className="menu-item">Modul</div>
          <div className="menu-item">Peserta</div>
          <div className="menu-item">Group Chat</div>
          <div className="menu-item">Pemateri</div>
        </div>
        <div style={{ marginTop: 40 }}>
          <div className="small">PROFILE</div>
          <div className="menu-item">Settings</div>
          <div className="menu-item">Kalender</div>
        </div>
        <div style={{ position: "absolute", bottom: 24, left: 18, right: 18 }}>
          <button
            onClick={logout}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              background: "#ff6b6b",
              color: "#fff",
              border: "none",
            }}
          >
            Log Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="content-area">
        <div className="header">
          <div>
            <h3 style={{ margin: 0 }}>Learning Management System</h3>
            <div className="small">Selamat datang, {profile.full_name}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <input
              placeholder="Search course..."
              value={search}
              onChange={handleSearch}
              style={{
                padding: 10,
                borderRadius: 12,
                border: "1px solid #e6e9ef",
              }}
            />
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                background: "#ddd",
              }}
            ></div>
          </div>
        </div>

        {/* HERO */}
        <section className="hero">
          <div style={{ flex: 1 }}>
            <div className="small">PEMROGRAMAN</div>
            <h2 style={{ margin: "6px 0" }}>
              Pemrograman Frontend Modern dengan Ionic React
            </h2>
            <p className="small">
              Belajar membuat SPA modern dengan best practices dan patterns.
            </p>
            <div style={{ marginTop: 12 }}>
              <button
                style={{
                  padding: "10px 16px",
                  borderRadius: 8,
                  background: "#fff",
                  border: "none",
                }}
              >
                MULAI LEARNING
              </button>
            </div>
          </div>
          <div style={{ width: 220 }}>
            <div
              style={{ background: "#ffffff22", padding: 12, borderRadius: 10 }}
            >
              Pemateri By Josep
              <br />
              14-06-2025
            </div>
          </div>
        </section>

        {/* MODUL KOMPETENSI */}
        <h4 style={{ marginTop: 18 }}>MODUL KOMPETENSI</h4>

        <div className="module-grid">
          {contents.length ? (
            contents.map((c) => (
              <div
                className="card"
                key={c.id}
                onClick={() => openDetail(c.id)}
                style={{ cursor: "pointer" }}
              >
                <div
                  style={{
                    height: 120,
                    borderRadius: 8,
                    background: "#eef2ff",
                    marginBottom: 10,
                  }}
                ></div>
                <h4 style={{ margin: "6px 0" }}>{c.title}</h4>
                <div className="small">{c.body?.slice(0, 90)}</div>
                <div style={{ marginTop: 10 }} className="small">
                  Status: {c.status || "draft"}
                </div>
              </div>
            ))
          ) : (
            <div>Tidak ada data</div>
          )}
        </div>

        {/* FORM CREATE / EDIT */}
        <div
          style={{
            marginTop: 24,
            background: "#fff",
            padding: 16,
            borderRadius: 12,
          }}
        >
          <h4>{selected ? "Edit Konten" : "Buat Konten Baru"}</h4>
          <div style={{ display: "grid", gap: 10 }}>
            <input
              placeholder="Judul"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              style={{
                padding: 10,
                borderRadius: 8,
                border: "1px solid #e6e9ef",
              }}
            />
            <textarea
              placeholder="Isi konten"
              value={form.body}
              onChange={(e) => setForm({ ...form, body: e.target.value })}
              rows={3}
              style={{
                padding: 10,
                borderRadius: 8,
                border: "1px solid #e6e9ef",
              }}
            />
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              style={{
                padding: 10,
                borderRadius: 8,
                border: "1px solid #e6e9ef",
              }}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <div style={{ display: "flex", gap: 8 }}>
              {selected ? (
                <>
                  <button
                    onClick={handleUpdate}
                    style={{
                      padding: "10px 16px",
                      borderRadius: 8,
                      background: "#4c6ef5",
                      color: "#fff",
                      border: "none",
                    }}
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(selected.id)}
                    style={{
                      padding: "10px 16px",
                      borderRadius: 8,
                      background: "#ff6b6b",
                      color: "#fff",
                      border: "none",
                    }}
                  >
                    Hapus
                  </button>
                  <button
                    onClick={() => setSelected(null)}
                    style={{
                      padding: "10px 16px",
                      borderRadius: 8,
                      background: "#adb5bd",
                      color: "#fff",
                      border: "none",
                    }}
                  >
                    Batal
                  </button>
                </>
              ) : (
                <button
                  onClick={handleCreate}
                  style={{
                    padding: "10px 16px",
                    borderRadius: 8,
                    background: "#51cf66",
                    color: "#fff",
                    border: "none",
                  }}
                >
                  Tambah
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="right-col">
        <div style={{ background: "#fff", padding: 16, borderRadius: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                background: "#ddd",
              }}
            ></div>
            <div>
              <div style={{ fontWeight: 700 }}>
                SELAMAT DATANG, {profile.full_name.toUpperCase()}
              </div>
              <div className="small">Di LMS by Adhivasindo</div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
