document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // إضافة مهمة جديدة
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;

        const li = document.createElement('li');
        li.innerHTML = `
            <span class="task-text">${taskText}</span>
            <button class="delete-btn">حذف</button>
        `;
        taskList.appendChild(li);
        taskInput.value = '';

        // إضافة حدث للنقر على زر الحذف
        li.querySelector('.delete-btn').addEventListener('click', function() {
            li.remove();
        });

        // إضافة حدث للنقر على المهمة لإكمالها
        li.querySelector('.task-text').addEventListener('click', function() {
            li.classList.toggle('completed');
        });
    }
});
