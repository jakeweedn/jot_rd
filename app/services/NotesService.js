import { AppState } from "../AppState.js";
import { Note } from "../models/Note.js";

class NotesService {

    selectActiveNote(noteId) {

        console.log('🐈', noteId);
        let selectedNote = AppState.notes.find((note) => note.id == noteId)
        console.log('👍', selectedNote);

        AppState.activeNote = selectedNote
        console.log('💰', AppState.activeNote);





    }


    createNote(data) {

        console.log('data in the service', data)

        const newNote = new Note(data)
        AppState.notes.push(newNote)

        console.log('Notes after adding new note', AppState.notes)

        //this.createNotes()



    }

    deleteNote(noteId) {

        const noteIndex = AppState.notes.findIndex(note => note.id == noteId)
        console.log('note 📝', noteIndex);

        AppState.notes.splice(noteIndex, 1);

        // this.saveNotes()


    }


}


export const notesService = new NotesService()