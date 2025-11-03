import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const history = useHistory();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await api.post("/auth/login", { email, password });
      const token =
        res.data.token || res.data.accessToken || res.data.data?.token;
      const user = res.data.user || res.data.data?.user;

      if (token && user) {
        // ✅ Simpan token & user ke localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        // Arahkan ke dashboard
        history.push("/");
      } else {
        setErr("Login gagal: token atau user tidak ditemukan.");
      }
    } catch (err) {
      setErr(err.response?.data?.message || err.message);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f7fb",
      }}
    >
      <div
        style={{
          width: 420,
          background: "#fff",
          padding: 28,
          borderRadius: 12,
          boxShadow: "0 12px 30px rgba(14,20,47,0.06)",
        }}
      >
        <h2 style={{ margin: 0 }}>Login</h2>
        <p className="small">Masuk ke akunmu</p>

        <form onSubmit={submit}>
          <div style={{ marginTop: 12 }}>
            <label className="small">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              style={{
                width: "100%",
                padding: 10,
                marginTop: 6,
                borderRadius: 8,
                border: "1px solid #e6e9ef",
              }}
            />
          </div>

          <div style={{ marginTop: 12 }}>
            <label className="small">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="password"
              style={{
                width: "100%",
                padding: 10,
                marginTop: 6,
                borderRadius: 8,
                border: "1px solid #e6e9ef",
              }}
            />
          </div>

          {err && <div style={{ color: "crimson", marginTop: 10 }}>{err}</div>}

          <button
            style={{
              marginTop: 16,
              width: "100%",
              padding: 12,
              borderRadius: 8,
              background: "var(--ion-color-primary)",
              color: "#fff",
              border: "none",
            }}
          >
            Masuk
          </button>
        </form>

        <div style={{ marginTop: 12, textAlign: "center" }}>
          <Link to="/register">Daftar akun</Link>
        </div>
      </div>
    </div>
  );
}
