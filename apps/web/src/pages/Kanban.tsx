import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import { fetchTasks } from "../services/api";

const socket = io(import.meta.env.VITE_API_URL || "http://localhost:4000");

export default function Kanban() {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(()=> {
    fetchTasks().then(setTasks);
    socket.on("task:updated", (t:any) => {
      setTasks(prev => {
        const idx = prev.findIndex(x=>x.id===t.id);
        if(idx>=0) { const copy = [...prev]; copy[idx] = t; return copy; }
        return [t, ...prev];
      });
    });
    return ()=> { socket.off("task:updated"); };
  }, []);

  return (
    <div style={{display:"flex",gap:12}}>
      {["Backlog","To Do","In Progress","Review","Done"].map(col => (
        <div key={col} style={{width:260,background:"#f8fafc",padding:12,borderRadius:8}}>
          <h4>{col}</h4>
          {tasks.filter(t=>t.status===col).map(t=>(
            <div key={t.id} style={{background:"#fff",padding:10,borderRadius:8,marginBottom:8}}>
              <div style={{fontWeight:600}}>{t.title}</div>
              <div style={{fontSize:12,color:"#6b7280"}}>{t.assignee_id || "Unassigned"}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
