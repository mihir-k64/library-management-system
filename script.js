// Library Management System
let books = [];

// Initialize form event listener
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('bookForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('title').value;
        const author = document.getElementById('author').value;
        const isbn = document.getElementById('isbn').value;
        addBook(title, author, isbn);
        form.reset();
    });
});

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

function displayBooks(booksToDisplay = books) {
    const booksDiv = document.getElementById('books');
    booksDiv.innerHTML = '';
    
    if (booksToDisplay.length === 0) {
        booksDiv.innerHTML = '<p>No books available</p>';
        return;
    }
    
    booksToDisplay.forEach(book => {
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
    const searchTerm = document.getElementById('searchBox').value.toLowerCase().trim();
    
    // HOTFIX: If search is empty, show all books
    if (searchTerm === '') {
        displayBooks();
        return;
    }
    
    const filtered = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) || 
        book.author.toLowerCase().includes(searchTerm)
    );
    
    displayBooks(filtered);
}
