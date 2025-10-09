import { generateId } from "../utils/GenerateId.js";


export class Note {

    constructor(data) {

        this.id = data.id || generateId();
        this.title = data.title;
        this.color = data.color;
        this.body = data.body || ''
        this.createdAt = data.createdAt == undefined ? new Date() : new Date(data.createdAt)

        this.updatedAt = data.updatedAt == undefined ? null : new Date(data.updatedAt)

        // this.updatedAt = new Date(data.updatedAt)



    }

    get listTemplate() {

        return /*HTML*/ `

        
       <div class="note-border note-hover my-3" style="border-color: ${this.color}; background-color: white" onclick = "app.notesController.selectActiveNote('${this.id}')"> 
            <h2 class = "text-center"> ${this.title} </h2>
            <h4> Created on: ${this.createdDate}, Updated on: </h4>        
        </div>
        
        `
    }

    get activeNoteTemplate() {

        return /*HTML*/ `
        <div class = "active-border mx-3" style="border-color: ${this.color}; background-color: white">
        <h1 class="text-center"> ${this.title} </h1>

        <p class = "text-center"> Created on: ${this.createdDate}, Updated on: ${this.updatedDate} ${this.updatedTime} </p>

        


         <form onsubmit = "app.notesController.saveActiveNote()">

         <textarea placeholder ="Edit note here" id="note-body" name="body" class="form-control" >${this.body}</textarea>

         
         
         
         
         
        <div class="text-center">
         <button class="my-2 btn btn-danger" type="submit" > Save Note </button>
        </div>
         </form> 

        
        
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


        if (this.updatedAt == null) {
            return "Not Updated"

        }


        return this.updatedAt.toLocaleDateString()


    }

    get updatedTime() {

        if (this.updatedAt == null) {
            return " "

        }

        return this.updatedAt.toLocaleTimeString()
    }




}