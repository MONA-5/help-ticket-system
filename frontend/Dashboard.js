import React, { useEffect, useState } from "react";
import RaiseTicketForm from "./RaiseTicketForm";
import TicketTable from "./TicketTable";

function Dashboard() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/tickets")
      .then(res => res.json())
      .then(data => setTickets(data))
      .catch(err => console.error(err));
  }, []);

  const onTicketAdded = (ticket) => {
    setTickets(prev => [...prev, ticket]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome Admin</h2>
      <RaiseTicketForm onTicketAdded={onTicketAdded} />
      <TicketTable tickets={tickets} />
    </div>
  );
}

export default Dashboard;
