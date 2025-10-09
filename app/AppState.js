import { Note } from './models/Note.js'
import { EventEmitter } from './utils/EventEmitter.js'
import { createObservableProxy } from './utils/ObservableProxy.js'

class ObservableAppState extends EventEmitter {

  /**@type {import('./models/Example.js').Example[]} */
  examples = []


  // noteCount = 0;

  /** @type {Note[]} */
  notes = [

    // new Note({

    //   title: "New Note",
    //   color: "green",
    //   body: "This is the body of the new note.",

    //   createdAt: '2025-08-02',
    //   updatedAt: '2025-08-13'


    // }),

    // new Note({

    //   title: "A Cool Note",
    //   color: "blue",
    //   body: "This is a cool note.",

    //   createdAt: '2025-09-04',
    //   updatedAt: '2025-09-13'


    // })



  ]

  /**@type {Note} */
  activeNote = null

}

export const AppState = createObservableProxy(new ObservableAppState())