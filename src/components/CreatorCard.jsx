import React from "react";

const CreatorCard = ({ name, role }) => (
  <div className="border p-4 rounded shadow">
    <h2 className="font-bold">{name}</h2>
    <p>{role}</p>
  </div>
);

export default CreatorCard;
