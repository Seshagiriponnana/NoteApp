import React, { useEffect, useState } from "react"
import { NavLink, Router, useNavigate} from "react-router-dom"
import { Navbar } from "./Navbar"
import { createNote,updateStoreNote,deleteNote } from "../Slices/Notes"
import { useDispatch, useSelector } from "react-redux"
import store from "../Redux-store/Store"
import { useSearchParams } from "react-router-dom"
import { toast } from "react-toastify"
import { useRef } from "react"
import './Home.css';
export function Home() {
    const [title, setTitle] = useState("")
    const[content,setContent]=useState("")
    const[updateNote,setUpdateNote]=useState()
    const dispatch=useDispatch();
    const [updateURL]=useSearchParams();
    const value=useSelector(state=>state.notes.allNotes);
    // console.log(value);
    const notesId=updateURL.get("noteId");
    // console.log(notesId);
    const navigate=useNavigate();
    const refValue=useRef();
    useEffect(()=>
{ 
    
    if(notesId)
    {
        console.log(notesId);
    const changeNote=(value.filter((note)=>{
        console.log("filter")
        return note.id==notesId
    }))
    setUpdateNote(changeNote);
       }
},[notesId])

useEffect(()=>
{
    if(updateNote)
    {
    setTitle(updateNote[0].title);
    setContent(updateNote[0].content);
    }
},[updateNote])
// console.log(updateNote)
    function sendNote()
    {
        
        
        if(title!="")
        {
       const singleNote={
        id:updateNote?.[0]?.id || Date.now(),
        title: title,
        content:  content,
        createdAt:updateNote?.[0]?.createdAt|| Date()
       }
       console.log(singleNote)
       if(notesId){
        dispatch(updateStoreNote(singleNote));
        console.log("Note Updated Successfully");
        navigate('/');
       }
       else
        dispatch(createNote(singleNote))
          setTitle("");
       setContent("");
     
         }
         else
            alert("title can't be empty");
      refValue.current.focus();
    }
    return (
        <div className="notesContainer">
            <Navbar />
            <div className="notes">
                <div className="noteHeader">
                    <input
                        type="text"
                        placeholder="Enter Title"
                        value={ title}
                        ref={refValue}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <button onClick={sendNote}  >{notesId?"Update note":"Create Note"}</button>
                </div>
                <br></br>
                <textarea type="text" placeholder="enter content" rows={25} cols={20} value={content}
                onChange={(e)=>setContent(e.target.value)}> </textarea>
            </div>
        </div>
    )
}