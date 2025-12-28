// Get all books from localStorage
let books = JSON.parse(localStorage.getItem('books')) || [];
let editIndex = null;

// Start the app
function startApp() {
    displayBooks();
    document.getElementById('bookForm').addEventListener('submit', saveBook);
}

// Save book (add new or update existing)
function saveBook(e) {
    e.preventDefault();

    // Get form values
    const title = document.getElementById('bookTitle').value.trim();
    const author = document.getElementById('author').value.trim();
    const genre = document.getElementById('genre').value.trim();
    const year = document.getElementById('year').value.trim();
    const status = document.getElementById('status').value;
    const rating = document.getElementById('rating').value;
    const review = document.getElementById('review').value.trim();

    // Check if all required fields are filled
    if (!title || !author || !genre || !status) {
        alert('Please fill in all required fields!');
        return;
    }

    // Check if book title already exists (except when editing)
    const duplicate = books.find((book, i) => 
        book.title.toLowerCase() === title.toLowerCase() && i !== editIndex
    );
    
    if (duplicate) {
        alert('A book with this title already exists!');
        return;
    }

    // Create book object
    const book = {
        title: title,
        author: author,
        genre: genre,
        year: year || 'N/A',
        status: status,
        rating: rating || 'Not rated',
        review: review || 'No review yet'
    };

    // Add or update book
    if (editIndex === null) {
        books.push(book);
    } else {
        books[editIndex] = book;
        editIndex = null;
        document.getElementById('submitBtn').textContent = 'Add Book';
    }

    // Save to localStorage and refresh display
    localStorage.setItem('books', JSON.stringify(books));
    document.getElementById('bookForm').reset();
    displayBooks();
}

// Display all books
function displayBooks() {
    const tableBody = document.getElementById('tableBody');
    const cardContainer = document.getElementById('cardContainer');

    // If no books, show empty message
    if (books.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" class="empty-state">No books yet. Add your first book!</td></tr>';
        cardContainer.innerHTML = '<p class="empty-state">No books to display</p>';
        return;
    }

    // Display table view
    tableBody.innerHTML = '';
    books.forEach((book, index) => {
        tableBody.innerHTML += `
            <tr>
                <td><strong>${book.title}</strong></td>
                <td>${book.author}</td>
                <td>${book.genre}</td>
                <td>${book.year}</td>
                <td>${getStatusBadge(book.status)}</td>
                <td>${getRatingStars(book.rating)}</td>
                <td>
                    <button class="btn-edit" onclick="editBook(${index})">Edit</button>
                    <button class="btn-delete" onclick="deleteBook(${index})">Delete</button>
                </td>
            </tr>
        `;
    });

    // Display card view
    cardContainer.innerHTML = '';
    books.forEach((book, index) => {
        cardContainer.innerHTML += `
            <div class="card">
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Genre:</strong> ${book.genre}</p>
                <p><strong>Year:</strong> ${book.year}</p>
                <p><strong>Status:</strong> ${getStatusBadge(book.status)}</p>
                <p><strong>Rating:</strong> ${getRatingStars(book.rating)}</p>
                ${book.review !== 'No review yet' ? `<p class="review"><strong>Review:</strong> ${book.review}</p>` : ''}
                <div class="card-actions">
                    <button class="btn-edit" onclick="editBook(${index})">Edit</button>
                    <button class="btn-delete" onclick="deleteBook(${index})">Delete</button>
                </div>
            </div>
        `;
    });
}

// Get colored status badge
function getStatusBadge(status) {
    if (status === 'Want to Read') return '<span class="badge badge-want">Want to Read</span>';
    if (status === 'Currently Reading') return '<span class="badge badge-reading">Currently Reading</span>';
    if (status === 'Completed') return '<span class="badge badge-completed">Completed</span>';
    return status;
}

// Get star rating display
function getRatingStars(rating) {
    if (rating === 'Not rated') return '<span class="rating-text">Not rated</span>';
    
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '⭐';
        } else {
            stars += '☆';
        }
    }
    return stars;
}

// Edit book
function editBook(index) {
    const book = books[index];
    
    document.getElementById('bookTitle').value = book.title;
    document.getElementById('author').value = book.author;
    document.getElementById('genre').value = book.genre;
    document.getElementById('year').value = book.year === 'N/A' ? '' : book.year;
    document.getElementById('status').value = book.status;
    document.getElementById('rating').value = book.rating === 'Not rated' ? '' : book.rating;
    document.getElementById('review').value = book.review === 'No review yet' ? '' : book.review;
    
    editIndex = index;
    document.getElementById('submitBtn').textContent = 'Update Book';
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Delete book
function deleteBook(index) {
    if (confirm('Are you sure you want to delete this book?')) {
        books.splice(index, 1);
        localStorage.setItem('books', JSON.stringify(books));
        displayBooks();
    }
}

// Start app when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
} else {
    startApp();
}