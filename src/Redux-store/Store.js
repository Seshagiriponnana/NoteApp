import { configureStore } from '@reduxjs/toolkit'
import noteSlice from '../Slices/Notes.js'
let store=configureStore({
  reducer: {
    notes:noteSlice
  },
})
export default store;