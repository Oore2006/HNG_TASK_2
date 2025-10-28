import React, { useState, useEffect } from "react";
import { getTickets, createTicket, updateTicket, deleteTicket } from "../utils/data";


const Tickets = () => {
  const [tickets, setTickets] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("open");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tickets") || "[]");
    setTickets(saved);
  }, []);

  const saveTickets = (newTickets) => {
    setTickets(newTickets);
    localStorage.setItem("tickets", JSON.stringify(newTickets));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    const newTicket = {
      id: Date.now(),
      title,
      desc,
      status,
    };
    const updated = [...tickets, newTicket];
    saveTickets(updated);
    setTitle("");
    setDesc("");
    alert("Ticket created!");
  };

  const toggleStatus = (id) => {
    const updated = tickets.map(t =>
      t.id === id ? { ...t, status: t.status === "open" ? "closed" : "open" } : t
    );
    saveTickets(updated);
  };

  const deleteTicket = (id) => {
    const updated = tickets.filter(t => t.id !== id);
    saveTickets(updated);
  };

  return (
    <div className="tickets">
      <h2>Ticket Management</h2>

      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          required
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="open">Open</option>
          <option value="closed">Closed</option>
        </select>
        <button type="submit">Create Ticket</button>
      </form>

      <div className="ticket-list">
        {tickets.map((t) => (
          <div key={t.id} className="ticket-card">
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
            <span>Status: {t.status}</span>
            <div>
              <button onClick={() => toggleStatus(t.id)}>Toggle</button>
              <button onClick={() => deleteTicket(t.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tickets;
