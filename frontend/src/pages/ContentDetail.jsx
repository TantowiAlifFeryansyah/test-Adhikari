import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

export default function ContentDetail() {
  const { id } = useParams();
  const [content, setContent] = useState(null);

  useEffect(() => {
    fetchContent();
  }, [id]);

  const fetchContent = async () => {
    try {
      const res = await api.get(`/contents/${id}`);
      setContent(res.data.item);
    } catch (err) {
      console.error(err);
    }
  };

  if (!content) return <div style={{ padding: 24 }}>Loading...</div>;

  return (
    <div style={{ padding: 24 }}>
      <Link to="/" style={{ textDecoration: "none" }}>← Kembali</Link>
      <h2>{content.title}</h2>
      <p>{content.body}</p>
      <div>Status: {content.status}</div>
      <div style={{ marginTop: 12, fontSize: 12, color: "#666" }}>
        Dibuat: {new Date(content.created_at).toLocaleString()}
      </div>
    </div>
  );
}
