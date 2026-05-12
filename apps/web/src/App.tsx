import React, { useState } from "react";
import Kanban from "./pages/Kanban";
import CreateTaskModal from "./pages/CreateTaskModal";

export default function App() {
  const [showCreate, setShowCreate] = useState(false);
  return (
    <div>
      <header>
        <div style={{fontWeight:700}}>TakChPM</div>
        <div>
          <button onClick={()=>setShowCreate(true)}>Create Task</button>
        </div>
      </header>
      <main style={{padding:20}}>
        <Kanban />
      </main>
      {showCreate && <CreateTaskModal onClose={()=>setShowCreate(false)} />}
    </div>
  );
}
