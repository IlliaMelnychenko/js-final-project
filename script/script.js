//СТОРІНКА "РОБОТА ІЗ КНИГАМИ"
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const genreInput = document.getElementById("genre");
const yearInput = document.getElementById("year");
const addBookButton = document.getElementById("add-book");
const booksList = document.getElementById("booksList");
let books = JSON.parse(localStorage.getItem("books")) || [];
// Очищення строки книг
function clearInput(){
    titleInput.value = "";
    authorInput.value = "";
    genreInput.value = "";
    yearInput.value = "";
}
//Зберігання книг у Local Storage
function saveBooks() {
    localStorage.setItem("books",JSON.stringify(books));
}
function renderBooks(){
    booksList.innerHTML = "";
    books.forEach(book =>{
        const bookItem = document.createElement("div");
        bookItem.classList.add("book-item");
        bookItem.innerHTML = `<h4>${book.title}</h4><p>${book.author}</p><p>${book.genre}</p><p>${book.year}</p><button class='deleteBook' id='${book.id}'>Видалити</button><button class='editBook' id='${book.id}'>Редагувати</button>`;
        booksList.appendChild(bookItem);
    });
}
//Додавання книги
renderBooks();
function addBook(){
    const title = titleInput.value;
    const author = authorInput.value;
    const genre = genreInput.value;
    const year = Number(yearInput.value);
    if(isNaN(year) || year <=0){
        alert("Рік повинен бути додатнім");
        return;
    }
    if(!isNaN(author)){
        alert("Автор не може бути числом");
        return;
    }
    if(!isNaN(genre)){
        alert("Жанр не може бути числом");
        return;
    }
    if(title && author && genre && year){
        const book ={
            id: Date.now(),
            title,
            author,
            genre,
            year
        };
        books.push(book);
        saveBooks();
        renderBooks();
        clearInput();
    }
    else{
        alert("Будь ласка, заповніть всі поля");
    }
}
//Видалення книги
function deleteBook(index){
     books.splice(index,1)
    localStorage.setItem("books",JSON.stringify(books));
    renderBooks();
}
booksList.addEventListener('click',function(e){
   if(e.target.classList.contains('deleteBook')){
       const bookId = e.target.id;
       const index = books.findIndex(book => book.id == bookId);
       deleteBook(index);
   }
})



//Редагування книги

function editBook(){
    const book = books.find(book => book.id === editId);
    if(book){
        book.title = titleInput.value;
        book.author = authorInput.value;
        book.genre = genreInput.value;
        book.year = yearInput.value;
        editId = null
        saveBooks();
        renderBooks();
        clearInput();
    }
}
let editId = null;
addBookButton.addEventListener("click",function(){
    if(editId === null){
        addBook();
    } else {
        editBook();
    }
});
booksList.addEventListener('click',function(e){
    if(e.target.classList.contains('editBook')){
        const bookId = Number(e.target.id);
        const book = books.find(book => book.id === bookId);
        if(book){
            titleInput.value = book.title;
            authorInput.value = book.author;
            genreInput.value = book.genre;
            yearInput.value = book.year;
            editId = book.id;
        }
    }
})