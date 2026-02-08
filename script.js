// Library Management System
let books = [];

function addBook(title, author, isbn) {
    const book = {
        id: Date.now(),
        title: title,
        author: author,
        isbn: isbn,
        issued: false
    };
    books.push(book);
    displayBooks();
}

function displayBooks() {
    const booksDiv = document.getElementById('books');
    booksDiv.innerHTML = '';
    
    if (books.length === 0) {
        booksDiv.innerHTML = '<p>No books available</p>';
        return;
    }
    
    books.forEach(book => {
        booksDiv.innerHTML += `
            <div class="book-item">
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>ISBN:</strong> ${book.isbn}</p>
                <p><strong>Status:</strong> ${book.issued ? 'Issued' : 'Available'}</p>
            </div>
        `;
    });
}

function searchBooks() {
    const searchTerm = document.getElementById('searchBox').value.toLowerCase();
    const booksDiv = document.getElementById('books');
    booksDiv.innerHTML = '';
    
    const filtered = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) || 
        book.author.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        booksDiv.innerHTML = '<p>No books found</p>';
        return;
    }
    
    filtered.forEach(book => {
        booksDiv.innerHTML += `
            <div class="book-item">
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>ISBN:</strong> ${book.isbn}</p>
                <p><strong>Status:</strong> ${book.issued ? 'Issued' : 'Available'}</p>
            </div>
        `;
    });
}
