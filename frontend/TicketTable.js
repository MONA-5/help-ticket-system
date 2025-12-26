import React from "react";

function TicketTable({ tickets }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {tickets.map(t => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.title}</td>
            <td>{t.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TicketTable;
