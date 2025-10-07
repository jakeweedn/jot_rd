import { AppState } from "../AppState.js";

class NotesService {

    selectActiveNote(noteId) {

        console.log('🐈', noteId);
        let selectedNote = AppState.notes.find((note) => note.id == noteId)
        console.log('👍', selectedNote);

        AppState.activeNote = selectedNote
        console.log('💰', AppState.activeNote);





    }

    deleteNote(noteId) {

        const noteIndex = AppState.notes.findIndex(note => note.id == noteId)
        console.log('note 📝', noteIndex);

        AppState.notes.splice(noteIndex, 1);

        // this.saveNotes()


    }


}


export const notesService = new NotesService()