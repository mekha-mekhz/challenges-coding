import React, { useState } from 'react'

function Noteapp() {
    const[note,Setnote]=useState("")
    const[notes,Setnotes]=useState([])
    const addnote=()=>{
        if(note.trim()==="")return 
        Setnotes([...notes,note])
        Setnote("")

    }
const deletenote=(index)=>
    {
         const updatedNotes = notes.filter((_, i) => i !== index); 
         Setnotes(updatedNotes)

}

  return (
    <>
    <div>
      <h2>Note Taking App</h2>

      <input
        type="text"
        placeholder="Write something..."
        value={note}
        onChange={(e) => Setnote(e.target.value)}
      />

      <button onClick={addnote}>Add</button>

      <ul>
        {notes.map((item, index) => (
          <li key={index}>
            {item}{" "}
            <button onClick={() => deletenote(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
    </>
  )
}

export default Noteapp