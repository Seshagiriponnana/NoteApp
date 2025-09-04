import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { NavLink } from "react-router-dom";
import { deleteNote } from "../Slices/Notes";

function AllNotes() {
    const [search, setSearch] = useState("")
    let values = useSelector(state => state.notes.allNotes)
    // console.log(values);
    const dispatch=useDispatch();
    const searchResult = values.filter((note) => {
        return note.title?.toLowerCase().includes(search.toLowerCase())
    })
    // console.log(searchResult)
    function handledeleteNote(id)
    {
        dispatch(deleteNote(id));
    }
    return (
        <div>
            <h1>All Notes</h1>
            <input type="text" placeholder="Search Here" value={search} onChange={(e) => setSearch(e.target.value)}></input>
            <div className="allNotesContainer">

             {searchResult.map((note) => { return <div className="allNotes" key={note.id}>{note.title}
                <NavLink to={{
                    pathname: `/`,
                    search:`?noteId=${note.id}`,
                }}> <button>update</button> </NavLink>
               
                    <NavLink to={{
                    pathname: `/singlenotes/${note.id}`,
                    
                }}> <button>View note</button> </NavLink>
                <button onClick={()=>handledeleteNote(note.id)}>Delete</button>
                <button>copy</button>
             </div> })
}       
                
            </div>
        </div>
    )
}
export { AllNotes }