import React from "react";

export default function MusicStudio() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">MusicStudio</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">Widget 1</div>
        <div className="bg-white p-4 rounded shadow">Widget 2</div>
        <div className="bg-white p-4 rounded shadow">Widget 3</div>
      </div>
    </div>
  );
}

