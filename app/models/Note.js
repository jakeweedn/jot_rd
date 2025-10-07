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

        <h3> ${this.title} </h3>
        
        `
    }



}