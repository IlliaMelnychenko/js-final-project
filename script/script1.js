//СТОРІНКА РОБОТА З ВІДВІДУВАЧАМИ
const addName = document.getElementById("addName");
const phoneNumber = document.getElementById("phoneNumber");
const userEmail = document.getElementById("userEmail");
const addUserButton = document.getElementById("addUserButton");
const usersList = document.getElementById("usersList");
const deleteUserButton = document.getElementById("deleteUserButton");
const editUserButton = document.getElementById("editUserButton");

let users = JSON.parse(localStorage.getItem("users")) || [];
let editId = null;
renderUsers();
//Очищення рядків
function clearInput(){
    addName.value = "";
    phoneNumber.value = "";
    userEmail.value = "";
}
// Додавання користувача
function addUser() {
    if(isNaN(phoneNumber.value)){
        alert("Номер телефону повинен бути числом");
        return;
    }
   if(!isNaN(addName.value)){
       alert("Ім'я не може бути числом");
       return;
   }
   if(!isNaN(userEmail.value)){
       alert("Email не може бути числом");
       return;
   }
    if(addName.value && phoneNumber.value && userEmail.value) {
        const user = {
            vydach: 0,
            id: Date.now(),
            name: addName.value,
            phone: phoneNumber.value,
            email: userEmail.value
        };
        users.push(user);
    }
    else{
        alert("Будь ласка, заповніть всі поля");
    }
}
function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}

addUserButton.addEventListener("click", function(){
    if(editId === null){
        const name = addName.value;
        const phone = phoneNumber.value;
        const email = userEmail.value;

        if(name && phone && email){
            addUser();
            saveUsers();
            renderUsers();
            clearInput();
        }
        else{
            alert("Будь ласка, заповніть всі поля.");
        }
    }});


//Показ
function renderUsers(){
       usersList.innerHTML = "";
    users.forEach(user => {
        const userItem = document.createElement("div");
        userItem.classList.add("user-item");
        userItem.innerHTML = `<h4>${user.name}</h4><p>${user.phone}</p><p>${user.email}</p><button class='deleteUser' id='${user.id}'>Видалити</button><button class='editUser' id='${user.id}'>Редагувати</button>`;
        usersList.appendChild(userItem);
    });
}


//Видалення користувачів
function deleteUser(index){
    users.splice(index,1)
    localStorage.setItem("users",JSON.stringify(users));
    renderUsers();
}
usersList.addEventListener('click',function(e){
   if(e.target.classList.contains('deleteUser')){
       const userId = e.target.id;
       const index = users.findIndex(user => user.id == userId);
       deleteUser(index);
   }
});

//Редагування користувачів
function updateButtonText() {
    if(editId === null){
        addUserButton.textContent = "Додати користувача";
    }
    else{
        addUserButton.textContent = "Зберегти зміни";
    }
}
function editUser(){
    const user = users.find(user => user.id === editId);
    if(user){
       user.name = addName.value;
       user.phone = phoneNumber.value;
       user.email = userEmail.value;

        editId = null;
        saveUsers();
        renderUsers();
        clearInput();
    }
}
addUserButton.addEventListener("click",function(){
    if(editId !== null){
        editUser();
        updateButtonText();
    }
});
usersList.addEventListener('click',function(e){
    if(e.target.classList.contains('editUser')){
        const userId = Number(e.target.id);
        const user = users.find(user => user.id === userId);
        if(user){
            addName.value = user.name;
            phoneNumber.value = user.phone;
            userEmail.value = user.email;
            editId = user.id;
            updateButtonText();
        }
    }
})