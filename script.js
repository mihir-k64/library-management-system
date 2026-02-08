// Library Management System
let books = [];

function addBook(title, author) {
    const book = {
        id: Date.now(),
        title: title,
        author: author,
        issued: false
    };
    books.push(book);
    displayBooks();
}

function displayBooks() {
    const booksDiv = document.getElementById('books');
    booksDiv.innerHTML = '';
    
    books.forEach(book => {
        booksDiv.innerHTML += `
            <div class="book-item">
                <h3>${book.title}</h3>
                <p>Author: ${book.author}</p>
            </div>
        `;
    });
}
