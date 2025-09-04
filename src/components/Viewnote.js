import { useParams } from "react-router-dom"
import { useSelector } from "react-redux";
import './Home.css';
import './Navbar.css'
export function Viewnote()
{
    const values=useSelector((state)=>state.notes.allNotes);
    console.log(values)
    const singleNoteId=useParams();
    console.log(singleNoteId);
    
    const singleNote=values.filter(note=>note.id==singleNoteId.id)
   // console.log(singleNote);
    return(
        <div>
            {/* Viewnote {singleNoteId.id} */}
            <div className="notesContainer">
                    <input
                        type="text"
                        placeholder="Enter Title"
                        value={singleNote[0].title}
                        disabled
                    />
                <br></br>
                <textarea type="text" placeholder="enter content" rows={25} cols={20} value={singleNote[0].content}
                 disabled> </textarea>
            </div>
        </div>
    )
}