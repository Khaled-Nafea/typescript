class User {
    ID;
    name;
    email;
    password;
    phone;
    age;
    notebooks = [];
    constructor(ID, name, email, password, phone, age) {
        this.ID = ID;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60.");
        }
    }
    getName() {
        return this.name;
    }
    addNoteBook(notebook) {
        this.notebooks.push(notebook);
        console.log(`NoteBook added to ${this.name}'s collection.`);
    }
    removeNoteBook(notebook) {
        this.notebooks = this.notebooks.filter((nb) => nb !== notebook);
        console.log(`NoteBook removed from ${this.name}'s collection.`);
    }
    getNoteBooks() {
        return this.notebooks;
    }
    displayInfo() {
        console.log(`
            ID: ${this.ID}
            Name: ${this.name}
            Email: ${this.email}
            Phone: ${this.phone}
            Age: ${this.age}`);
    }
}
class Note {
    ID;
    title;
    content;
    author;
    constructor(ID, title, content, author) {
        this.ID = ID;
        this.title = title;
        this.content = content;
        this.author = author;
    }
    getAuthorInfo() {
        console.log(`Author of "${this.title}":`);
        this.author.displayInfo();
    }
    preview() {
        const text = this.content.length > 20 ? this.content.slice(0, 20) + "..." : this.content;
        return `[${this.title}] ${text} (by ${this.author.getName()})`;
    }
}
class Admin extends User {
    notes;
    constructor(ID, name, email, password, phone, age, notes = []) {
        super(ID, name, email, password, phone, age);
        this.notes = notes;
    }
    addNote(note) {
        this.notes.push(note);
        console.log(`Added: ${note.title}`);
    }
    showNotes() {
        console.log(this.notes.map((note) => note.preview()));
    }
}
class NoteBook {
    notes = [];
    nextId = 1;
    addNote(title, content, author) {
        const newNote = new Note(this.nextId++, title, content, author);
        this.notes.push(newNote);
        console.log(`Added note: ${newNote.title}`);
        return newNote;
    }
    removeNote(noteId) {
        const exists = this.notes.some((n) => n.ID === noteId);
        if (!exists) {
            console.log(`Note with ID ${noteId} not found.`);
            return;
        }
        this.notes = this.notes.filter((n) => n.ID !== noteId);
        console.log(`Removed note with ID ${noteId}`);
    }
    showNotes() {
        console.log(this.notes.map((note) => note.preview()));
    }
}
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
        console.log("Item added.");
    }
    removeItem(item) {
        this.items = this.items.filter((i) => i !== item);
        console.log("Item removed.");
    }
    getAllItems() {
        return this.items;
    }
}
export {};
