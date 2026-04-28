//СТОРІНКА РОБОТА З КАРТКАМИ
const selectUser = document.getElementById("selectUser");
const selectBook = document.getElementById("selectBook");
const cardsButton = document.getElementById("cardsButton");
const cardList = document.querySelector(".sec1-cards");
let users = JSON.parse(localStorage.getItem("users")) || [];
let books = JSON.parse(localStorage.getItem("books")) || [];
let cards = JSON.parse(localStorage.getItem("cards")) || [];

//Збереження карток
function save(){
    localStorage.setItem('cards', JSON.stringify(cards));
}
//Створення карток
function createCard(){
    cardList.innerHTML = '';
    cards.forEach(card =>{
        const user = users.find(u => u.id == card.userId);
        const book = books.find(b => b.id == card.bookId);
        const cardItem = document.createElement("div");
        cardItem.classList.add("card");
        cardItem.innerHTML = `<h4>Користувач: ${user.name}</h4><p>Книжка: ${book.title}</p><p>Дата: ${card.date}</p><button class='return' data-id='${card.id}'>Повернути</button>`;
        cardList.appendChild(cardItem);
    });
}
//Для форми
function select(){
    selectUser.innerHTML = `<option value="">Оберіть користувача</option>`;
    selectBook.innerHTML = `<option value="">Оберіть книжку</option>`;
    users.forEach(user =>{
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        selectUser.appendChild(option);
    })
    books.forEach(book =>{
        const option = document.createElement("option");
        option.value = book.id;
        option.textContent = book.title;
        selectBook.appendChild(option);
    })
}

//Кнопка
cardList.addEventListener('click', function(e){
    if(e.target.classList.contains('return')){
        const cardId = e.target.dataset.id;
        cards = cards.filter(card => card.id != cardId);
        save();
        createCard();
    }
})
cardsButton.addEventListener("click", function(){
    const userId = selectUser.value;
    const bookId = selectBook.value;
    if(userId && bookId){
        const card = {
            id: Date.now(),
            userId: userId,
            bookId: bookId,
            date: new Date().toLocaleString()
        };
        const user = users.find(u => u.id == userId);
        cards.push(card);
        save();
        createCard();
    }
    else{
        alert("Будь ласка, оберіть користувача та книжку.");
    }
})
select();
createCard();