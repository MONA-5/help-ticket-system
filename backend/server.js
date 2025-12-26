const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory tickets storage
let tickets = [
  { id: 1, title: "Sample Ticket", description: "This is a sample ticket", status: "Open" },
];

// GET all tickets
app.get("/tickets", (req, res) => {
  res.json(tickets);
});

// POST new ticket
app.post("/tickets", (req, res) => {
  const { title, description } = req.body;
  const newTicket = {
    id: tickets.length + 1,
    title,
    description,
    status: "Open"
  };
  tickets.push(newTicket);
  res.status(201).json(newTicket);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
