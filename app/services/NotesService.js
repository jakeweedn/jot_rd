import { AppState } from "../AppState.js";
import { Note } from "../models/Note.js";
import { loadState, saveState } from "../utils/Store.js";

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

        this.saveNotesToLocal()

        //this.createNotes()



    }

    deleteNote(noteId) {

        const noteIndex = AppState.notes.findIndex(note => note.id == noteId)
        console.log('note 📝', noteIndex);

        AppState.notes.splice(noteIndex, 1);

        AppState.activeNote = null; //this line ensures active note is no longer displayed after it is deleted

        this.saveNotesToLocal()


    }


    //Keeping the note count updated on the page:

    // addNoteCount() {

    //     console.log('service-click')
    //     AppState.noteCount++
    //     console.log(AppState.noteCount)






    // }

    // subtractNoteCount() {

    //     console.log('something weird')
    //     AppState.noteCount--
    //     console.log(AppState.noteCount)


    // }


    saveActiveNote(updatedData) {

        console.log("Is this working?")
        const activeNote = AppState.activeNote

        activeNote.body = updatedData.body
        activeNote.updatedAt = new Date()

        AppState.emit('activeNote')
        this.saveNotesToLocal()





    }


    //Local Stoarge: 

    loadNotesFromLocal() {

        let notes = loadState('notes', [Note])
        console.log('loaded data', notes)
        AppState.notes = notes
        // AppState.noteCount = AppState.notes.length

    }

    saveNotesToLocal() {

        console.log('saving notes')
        let notes = AppState.notes
        saveState('notes', notes)
    }



}


export const notesService = new NotesService()