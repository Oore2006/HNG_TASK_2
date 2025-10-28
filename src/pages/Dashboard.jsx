import React from "react";
import { Link } from "react-router-dom";
// import { isAuthenticated, logoutUser } from "../utils/auth";


const Dashboard = () => {
  const totalTickets = JSON.parse(localStorage.getItem("tickets") || "[]");
  const open = totalTickets.filter(t => t.status === "open").length;
  const closed = totalTickets.filter(t => t.status === "closed").length;

  const logout = () => {
    localStorage.removeItem("ticketapp_session");
    window.location.href = "/auth/login";
  };

  return (
    <div className="dashboard">
      <header>
        <h2>Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="stats">
        <div className="card">Total Tickets: {totalTickets.length}</div>
        <div className="card">Open: {open}</div>
        <div className="card">Closed: {closed}</div>
      </div>

      <Link to="/tickets" className="btn">Go to Ticket Management</Link>
    </div>
  );
};

export default Dashboard;
