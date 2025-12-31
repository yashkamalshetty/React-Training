function addTask() {
    const add_task = document.getElementById('new_task');
    const ul = document.getElementById('list');
    const li = document.createElement('li');
    const span = document.createElement('span');
    const btn = document.createElement('button');
    const check_box = document.createElement('input');

    check_box.type = 'checkbox';
    btn.textContent = 'Delete';
    span.textContent = add_task.value;
    if(span.textContent === "") {
        alert("Please enter a task");
        return;
    }

    btn.addEventListener('click', function() {
        ul.removeChild(li);
    });

    check_box.addEventListener('click', function() {
        span.style.textDecoration = check_box.checked ? 'line-through' : 'none';
    });

    li.appendChild(span);
    li.appendChild(check_box);
    li.appendChild(btn);
    ul.appendChild(li);
}





