// Array untuk menyimpan tugas
let todos = [];

// DOM Elements
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const dateInput = document.getElementById('dateInput');
const todoBody = document.getElementById('todoBody');
const filterInput = document.getElementById('filterInput');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const errorMsg = document.getElementById('errorMsg');
const noTaskMsg = document.getElementById('noTaskMsg');

// Event Listener untuk Form Submit (Tambah Tugas)
todoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const task = todoInput.value.trim();
    const date = dateInput.value;
    
    // Validasi Input
    if (!task || !date) {
        errorMsg.style.display = 'block';
        return;
    }
    errorMsg.style.display = 'none';
    
    // Buat objek tugas
    const newTodo = { task, date, status: 'Pending', id: Date.now() };
    todos.push(newTodo);
    
    // Reset form
    todoInput.value = '';
    dateInput.value = '';
    
    // Tampilkan ulang daftar
    displayTodos();
});

// Event Listener untuk Filter
filterInput.addEventListener('input', function() {
    displayTodos();
});

// Event Listener untuk Delete All
deleteAllBtn.addEventListener('click', function() {
    if (confirm('Yakin ingin menghapus semua tugas?')) {
        todos = [];
        displayTodos();
    }
});

// Fungsi untuk Tampilkan Daftar Tugas (dengan Filter)
function displayTodos() {
    const filter = filterInput.value.toLowerCase();
    const filteredTodos = todos.filter(todo => todo.task.toLowerCase().includes(filter));
    
    todoBody.innerHTML = ''; // Kosongkan tabel
    noTaskMsg.style.display = filteredTodos.length === 0 ? 'block' : 'none';
    
    filteredTodos.forEach(todo => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${todo.task}</td>
            <td>${todo.date}</td>
            <td>${todo.status}</td>
            <td><button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button></td>
        `;
        todoBody.appendChild(row);
    });
}

// Fungsi Hapus Tugas
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    displayTodos();
}