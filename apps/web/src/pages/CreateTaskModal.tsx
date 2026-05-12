import React, { useState } from "react";
import axios from "axios";

export default function CreateTaskModal({ onClose }: { onClose: ()=>void }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const create = async () => {
    if(!title) return alert("Title required");
    await axios.post((import.meta.env.VITE_API_URL || "http://localhost:4000") + "/api/tasks", {
      title, description: desc
    });
    onClose();
  };
  return (
    <div style={{
      position:"fixed",inset:0,display:"flex",alignItems:"center",justifyContent:"center",
      background:"rgba(2,6,23,0.35)"
    }}>
      <div style={{width:520,background:"#fff",padding:16,borderRadius:10}}>
        <h3 style={{margin:0}}>Create Task</h3>
        <div style={{marginTop:8}}><input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} style={{width:"100%",padding:8}}/></div>
        <div style={{marginTop:8}}><textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} style={{width:"100%",padding:8,minHeight:80}}/></div>
        <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:12}}>
          <button onClick={onClose} style={{background:"#fff",color:"#2563eb",border:"1px solid #dbe4ff"}}>Cancel</button>
          <button onClick={create}>Create</button>
        </div>
      </div>
    </div>
  );
}
