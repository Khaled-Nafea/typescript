class User {
    private notebooks: NoteBook[] = [];

    constructor(
        protected ID: number,
        protected name: string,
        protected email: string,
        private password: string,
        protected phone: string,
        protected age: number
    ) {
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60.");
        }
    }

    getName(): string {
        return this.name;
    }

    addNoteBook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
        console.log(`NoteBook added to ${this.name}'s collection.`);
    }

    removeNoteBook(notebook: NoteBook): void {
        this.notebooks = this.notebooks.filter((nb) => nb !== notebook);
        console.log(`NoteBook removed from ${this.name}'s collection.`);
    }

    getNoteBooks(): NoteBook[] {
        return this.notebooks;
    }

    displayInfo(): void {
        console.log(`
            ID: ${this.ID}
            Name: ${this.name}
            Email: ${this.email}
            Phone: ${this.phone}
            Age: ${this.age}`);
    }
}

class Note {
    constructor(
        public ID: number,
        public title: string,
        public content: string,
        public author: User
    ) {}

    getAuthorInfo(): void {
        console.log(`Author of "${this.title}":`);
        this.author.displayInfo();
    }

    preview(): string {
        const text = this.content.length > 20 ? this.content.slice(0, 20) + "..." : this.content;
        return `[${this.title}] ${text} (by ${this.author.getName()})`;
    }
}

class Admin extends User {
    constructor(
        ID: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number,
        private notes: Note[] = []
    ) {
        super(ID, name, email, password, phone, age);
    }

   addNote(note: Note): void {
        this.notes.push(note);
        console.log(`Added: ${note.title}`);
    }
    showNotes(): void {
        console.log(this.notes.map((note) => note.preview()));
    }
}

class NoteBook {
    private notes: Note[] = [];
    private nextId: number = 1;

    addNote(title: string, content: string, author: User): Note {
        const newNote = new Note(this.nextId++, title, content, author);
        this.notes.push(newNote);
        console.log(`Added note: ${newNote.title}`);
        return newNote;
    }

    removeNote(noteId: number): void {
        const exists = this.notes.some((n) => n.ID === noteId);
        if (!exists) {
            console.log(`Note with ID ${noteId} not found.`);
            return;
        }
        this.notes = this.notes.filter((n) => n.ID !== noteId);
        console.log(`Removed note with ID ${noteId}`);
    }

    showNotes(): void {
        console.log(this.notes.map((note) => note.preview()));
    }
}

class Storage<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
        console.log("Item added.");
    }

    removeItem(item: T): void {
        this.items = this.items.filter((i) => i !== item);
        console.log("Item removed.");
    }

    getAllItems(): T[] {
        return this.items;
    }
}

