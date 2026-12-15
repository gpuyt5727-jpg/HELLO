const addBtn = document.getElementById('addBtn');
const addInput = document.getElementById('addInput');
const nameInput = document.getElementById('nameInput')
const userList = document.getElementById('userList');
const users = new Map();

renderUsers();
setInterval(uodatePerMinute, 60 * 1000);

addBtn.addEventListener('click', (event) => {
    if(/^\d+$/.test(addInput.value)){
        users.set(nameInput.value, (users.get(nameInput.value) ?? 0) + +addInput.value);
        nameInput.value = "";
        addInput.value = "";
        renderUsers();
        
    }
});






function renderUsers() {
    userList.innerHTML = '';

    for (const [key, value] of users) {
        const li = document.createElement('li');
        li.textContent = `${key}: ${value}`; 
        userList.appendChild(li);
    }
}

function updatePerMinute() {
    for (const [key, value] of users) {
        users.set(key, value * 1.01);
    }
    renderUsers();
}


