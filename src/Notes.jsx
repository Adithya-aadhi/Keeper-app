import { useState } from "react";
import NotesList from "./NotesList";
import Form from "./Form";

export default function KeepNotes(){

    const [notes,setNotes]=useState("")
    const [collection,setCollection]=useState([]);
    function handleChange(event){
        const newNote=event.target.value;
        console.log(newNote);
        setNotes(newNote);
    }

    function handleClick(event){
        event.preventDefault();
        if(!notes.trim()) return;
        setCollection(prev=>[...prev,notes]);
        setNotes("");
    }
    function handleDelete(id){
        return setCollection((prev)=>(prev.filter((data,index)=>id!=index)
        ))
    }
    return (
        <div className="notes-container">
            <Form handleChange={handleChange} handleClick={handleClick} notes={notes}/>
            <NotesList collection={collection} handleDelete={handleDelete}/>
        </div>
    );
}