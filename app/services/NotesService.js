import { AppState } from "../AppState.js";

class NotesService {

    selectActiveNote(noteId) {

        console.log('🐈', noteId);
        let selectedNote = AppState.notes.find((note) => note.id == noteId)
        console.log('👍', selectedNote);

        AppState.activeNote = selectedNote
        console.log('💰', AppState.activeNote);





    }



}


export const notesService = new NotesService()