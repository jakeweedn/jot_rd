import { AppState } from "../AppState.js";


export class NotesController {

    constructor() {

        this.drawNotes()



    }


    drawNotes() {

        let noteListingContent = '';
        AppState.notes.forEach(note => {

            noteListingContent += note.listTemplate
        })

        const noteListingElem = document.getElementById('note-listings')
        noteListingElem.innerHTML = noteListingContent

    }
}