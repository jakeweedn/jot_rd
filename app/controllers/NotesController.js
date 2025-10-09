import { AppState } from "../AppState.js";
import { notesService } from "../services/NotesService.js";
import { getFormData } from "../utils/FormHandler.js";

export class NotesController {

    constructor() {

        this.drawNotes()
        this.drawActiveNote() //might not need anymore


        //Observers:

        AppState.on('notes', this.drawNotes)
        AppState.on('notes', this.drawNoteCount)
        AppState.on('activeNote', this.drawActiveNote)

        notesService.loadNotesFromLocal()



    }


    drawNotes() {

        let noteListingContent = '';
        AppState.notes.forEach(note => {

            noteListingContent += note.listTemplate
        })

        const noteListingElem = document.getElementById('note-listings')
        noteListingElem.innerHTML = noteListingContent

    }

    selectActiveNote(noteId) {
        console.log('☁️', noteId);
        notesService.selectActiveNote(noteId)

    }

    drawActiveNote() {

        const activeNoteElement = document.getElementById("active-note")
        const activeNote = AppState.activeNote
        if (activeNote != null) {

            activeNoteElement.innerHTML = activeNote.activeNoteTemplate
        }

        else {

            activeNoteElement.innerHTML = `
                    <div class = "card text-secondary p-4 mx-5">
                    <h2> Please Select a Note to Get Started. </h2>
                    </div>
                
                `

        }


    }

    createNote(noteId) {

        event.preventDefault()
        let form = event.target

        console.log('A new note')

        const noteData = getFormData(form)
        console.log('note data from the form', noteData)

        notesService.createNote(noteData)

        //@ts-ignore
        form.reset()


    }

    deleteNote(noteId) {

        const confirmed = window.confirm('Are you sure you want to delete this note?')

        if (!confirmed) {

            return
        }

        console.log('deleting note with id of' + noteId)

        notesService.deleteNote(noteId)



    }




    saveActiveNote() {
        event.preventDefault()
        console.log('🥔');

        let form = event.target
        console.log('🎯', form);
        let formData = getFormData(form)
        console.log('✏️', formData)

        notesService.saveActiveNote(formData)



    }

    // Keeping the note count updated on the page: 

    // addNoteCount() {

    //     console.log('adding note count')
    //     notesService.addNoteCount()
    //     this.drawNoteCount()


    // }

    // subtractNoteCount() {

    //     console.log('subtracting note count')
    //     notesService.subtractNoteCount()
    //     this.drawNoteCount()


    // }

    drawNoteCount() {

        const noteElem = document.getElementById('note-count')
        const notes = AppState.notes.length

        noteElem.innerText = `Note count: ${notes.toString()}`

    }


}