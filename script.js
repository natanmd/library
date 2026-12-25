const library = [];

function Book (title, author, pageNumber, hasBeenRead) {
    this.title = title;
    this.author = author;
    this.pageNumber = pageNumber;
    this.hasBeenRead = hasBeenRead;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pageNumber, hasBeenRead) {
    let book = new Book(title, author, pageNumber, hasBeenRead);
    library.push(book);
}