import { generateId } from "../utils/GenerateId.js";


export class Note {

    constructor(data) {

        this.id = data.id || generateId();
        this.title = data.title;
        this.color = data.color;
        this.body = data.body;
        this.createdAt = new Date(data.createdAt)
        this.updatedAt = new Date(data.updatedAt)



    }

    get listTemplate() {

        return /*HTML*/ `

        
       <div class="note-border note-hover my-3" style="border-color: ${this.color};" onclick = "app.notesController.selectActiveNote('${this.id}')"> 
        <h2 class = "text-center"> ${this.title} </h2>
        <h4> Created on: ${this.createdDate} </h4>

        
        
        <p class = "text-center"> ${this.body} </p>

        
        
        </div>
        
        `
    }

    get activeNoteTemplate() {

        return /*HTML*/ `
        <div class = "active-border mx-3">
        <h1 class="text-center"> ${this.title} </h1>

        <p class = "text-center"> Created on: ${this.createdDate}, Updated on: ${this.updatedDate}  </p>

        <div class = "text-center"> ${this.body} </div>

        <div class = "text-center my-3">
        <button class = "btn btn-warning" onclick = "app.notesController.deleteNote('${this.id}'); app.notesController.subtractNoteCount()" > Delete Note 
        
        </button>
        </div> 

        

        </div> 
        `
    }

    get createdDate() {

        return this.createdAt.toLocaleDateString()

    }

    get updatedDate() {

        return this.updatedAt.toLocaleDateString()
    }



}