const library = [];
const display = [];

function Book (title, author, pageNumber, hasBeenRead) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }

    this.title = title;
    this.author = author;
    this.pageNumber = pageNumber;
    this.hasBeenRead = hasBeenRead;
    this.id = crypto.randomUUID();

    this.info = function() {
        return `${this.title} by ${this.author}, ${pageNumber} pages, ${hasBeenRead ? "read already." : "not read yet."}`;      
    }
}

Book.prototype.toggleRead = function() {
    // changes read status on the library array and on page display
    this.hasBeenRead = this.hasBeenRead ? false : true;
    
    const card = (display.find((item) => item[0].dataset.id === this.id))[0];
    const readElementSpan = card.querySelector(".read-boolean");
    readElementSpan.textContent = `Read: ${this.hasBeenRead ? "Yes" : "No"}`;
}

function addBookToLibrary(title, author, pageNumber, hasBeenRead) {
    let book = new Book(title, author, pageNumber, hasBeenRead);
    // console.log("created book\n");
    library.push(book);
    // console.log("added book to lib");
}

function handleBookCardDeletion(book, bookCard) {
    const index = display.findIndex(() => bookCard.dataset.id === book.id);
    display.splice(index, 1);
    library.splice(index, 1);
    bookCard.parentNode.removeChild(bookCard);
}

function convertObjectToCard(book) {
    // console.log(book.title);
    const bookCard = document.createElement("div");
    bookCard.setAttribute("data-id", book.id);

    // title
    let textSpan = document.createElement("span");
    textSpan.classList.add("book-title");
    textSpan.textContent = book.title;
    bookCard.appendChild(textSpan);

    // author
    textSpan = document.createElement("span");
    textSpan.classList.add("author");
    textSpan.textContent = book.author;
    bookCard.appendChild(textSpan);

    // pages
    textSpan = document.createElement("span");
    textSpan.classList.add("page-number");
    textSpan.textContent = book.pageNumber + " pages";
    bookCard.appendChild(textSpan);

    // read?
    textSpan = document.createElement("span");
    textSpan.classList.add("read-boolean");
    textSpan.textContent = `Read: ${book.hasBeenRead ? "Yes" : "No"}`;
    bookCard.appendChild(textSpan);

    const readToggleButton = document.createElement("button");
    readToggleButton.classList.add("read-toggle-button");
    readToggleButton.setAttribute("type", "button");
    readToggleButton.textContent = "Toggle read status";
    readToggleButton.addEventListener("click", () => book.toggleRead());
    bookCard.appendChild(readToggleButton);

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-book-button");
    deleteButton.setAttribute("type", "button");
    deleteButton.textContent = "Delete book";
    deleteButton.addEventListener("click", () => handleBookCardDeletion(book, bookCard));
    bookCard.appendChild(deleteButton);

    return bookCard;
}

function displayBooks() {
    const container = document.querySelector(".book-container");

    outer: for(const book of library) {
        // makes sure to not have any duplicates
        for(const elementArray of display){
            if(elementArray.includes(book.id)) continue outer;
        }

        // displays the book on the page
        const bookCard = convertObjectToCard(book);
        display.push([bookCard, book.id]);
        bookCard.classList.add("card");
        container.appendChild(bookCard);
    }
}

const dialog = document.querySelector(".add-book-prompt");
const addBookButton = document.getElementById("add-book-button");

addBookButton.addEventListener("click", () => dialog.showModal());

function handleFormSubmission() {
    const title = document.getElementById("form-book-title");
    const bookTitle = title.value;

    const first = document.getElementById("form-author-first-name");
    const authorFirst = first.value;

    const last = document.getElementById("form-author-last-name");
    const authorLast = last.value;

    const pageNum = document.getElementById("form-page-number");
    const pages = pageNum.value;

    const readSelec = document.querySelector('input[name="read-boolean"]:checked');
    const read = (readSelec.value === "Yes") ? true : false;

    addBookToLibrary(bookTitle, `${authorLast}, ${authorFirst}`, pages, read);
    displayBooks();
}   

const submitButton = document.getElementById("form-submit-button");

submitButton.addEventListener("click", (e) => {
    e.preventDefault();
    dialog.close();
    handleFormSubmission();
    })