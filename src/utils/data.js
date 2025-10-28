// utils/data.js

// Get all tickets
export const getTickets = () => {
  const tickets = localStorage.getItem("tickets");
  return tickets ? JSON.parse(tickets) : [];
};

// Save all tickets
export const saveTickets = (tickets) => {
  localStorage.setItem("tickets", JSON.stringify(tickets));
};

// Create new ticket
export const createTicket = (ticket) => {
  const all = getTickets();
  const newTicket = { id: Date.now(), ...ticket };
  all.push(newTicket);
  saveTickets(all);
  return newTicket;
};

// Update ticket
export const updateTicket = (id, updatedData) => {
  const all = getTickets();
  const updated = all.map(t => t.id === id ? { ...t, ...updatedData } : t);
  saveTickets(updated);
  return updated;
};

// Delete ticket
export const deleteTicket = (id) => {
  const all = getTickets().filter(t => t.id !== id);
  saveTickets(all);
  return all;
};
