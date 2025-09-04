import React from "react";
import { createSlice } from "@reduxjs/toolkit";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const notesSlice=createSlice(
    {
        name:"notes",
        initialState:{
            allNotes:JSON.parse(localStorage.getItem("allNotes"))||[]
        },
        reducers:
       {
        createNote:(state,actions)=>{(state.allNotes.push(actions.payload))
            localStorage.setItem("allNotes",JSON.stringify(state.allNotes))
        },
        updateStoreNote:(state,actions)=>{
            console.log(actions.payload)
            const noteId=actions.payload.id;
            state.allNotes.forEach(note => {
                if(note.id==noteId)
                {
                    note.title=actions.payload.title;
                    note.content=actions.payload.content
                }
            });
            localStorage.setItem("allNotes",JSON.stringify(state.allNotes));
            console.log( JSON.parse(localStorage.getItem("allNotes")))
            
        },

        
        deleteNote:(state,actions)=>{
            const noteId=actions.payload;
            state.allNotes=state.allNotes.filter((note)=>
              {
                 return note.id!=noteId
              }
            )
            console.log(state.allNotes);
            localStorage.setItem("allNotes",JSON.stringify(state.allNotes));
         
            
        }
            
        
       }
    }
);
export const {createNote,updateStoreNote,deleteNote}=notesSlice.actions;
export default notesSlice.reducer;