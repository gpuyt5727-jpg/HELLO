const addBtn = document.getElementById('addBtn');
const delBtn = document.getElementById('delBtn');
const addInput = document.getElementById('addInput');
const nameInput = document.getElementById('nameInput');
const userList = document.getElementById('userList');

const STORAGE_KEY = 'saved_users';

// 起動時に localStorage からデータを読み込んで Map を復元する
const savedData = localStorage.getItem(STORAGE_KEY);
const users = savedData ? new Map(JSON.parse(savedData)) : new Map();

// 現在の users を localStorage に保存する関数
function saveUsers() {
    const arrayData = [...users];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arrayData));
}

renderUsers();
setInterval(updatePerMinute, 60 * 1000);

addBtn.addEventListener('click', () => {
    if (/^-?\d+$/.test(addInput.value.trim())) {
        users.set(nameInput.value, (users.get(nameInput.value) ?? 0) + Number(addInput.value.trim()));
        if ((users.get(nameInput.value) ?? 0) <= 0) users.delete(nameInput.value);
        nameInput.value = '';
        addInput.value = '';
        saveUsers(); 
        renderUsers();
    }else if(addInput.value.trim() === "/-") {
        users.delete(nameInput.value);
        nameInput.value = '';
        addInput.value = '';
        saveUsers(); 
        renderUsers();
    }
});

delBtn.addEventListener('click', () => {
    const isYes = confirm("本当に削除しますか？"); 
    if (isYes) users.clear();
    saveUsers(); 
    renderUsers();
    }
);

function renderUsers() {
    userList.innerHTML = '';

    for (const [key, value] of users) {
        const li = document.createElement('li');
        li.textContent = `${key}: ${Math.round(value)}`;
        userList.appendChild(li);
    }
}

function updatePerMinute() {
    for (const [key, value] of users) {
        users.set(key, value * 1.01);
    }
    saveUsers();   
    renderUsers();
}
