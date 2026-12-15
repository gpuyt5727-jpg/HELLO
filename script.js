const addBtn = document.getElementById('addBtn');
const addInput = document.getElementById('addInput');
const nameInput = document.getElementById('nameInput')
const users = new Map();

addBtn.addEventListener('click', (event) => {
    if(/^\d+$/.test(addInput.value)){
        users.set(nameInput.value, (users.get(nameInput.value) ?? 0) + +addInput.value);
        nameInput.value = "";
        addInput.value = "";
    }
});
