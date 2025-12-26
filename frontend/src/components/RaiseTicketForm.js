import React, { useState } from "react";

function RaiseTicketForm({ onTicketAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submitTicket = async (e) => {
    e.preventDefault();

    const newTicket = {
      title,
      description,
      status: "Open"
    };

    const res = await fetch("http://localhost:5000/tickets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newTicket)
    });

    const data = await res.json();
    onTicketAdded(data);

    setTitle("");
    setDescription("");
  };

  return (
    <div>
      <h3>Raise Ticket</h3>
      <form onSubmit={submitTicket}>
        <input
          type="text"
          placeholder="Ticket Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br /><br />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Submit Ticket</button>
      </form>
    </div>
  );
}

export default RaiseTicketForm;
