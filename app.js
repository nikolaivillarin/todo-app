document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const list = document.getElementById('todo-list');
    const itemsLeft = document.getElementById('items-left');
    const emptyState = document.getElementById('empty-state');
    const filterBar = document.getElementById('filter-bar');

    let currentFilter = 'all';
    let idCounter = 0;
    const REMOVE_ANIMATION_MS = 260; // matches CSS fadeOut duration (0.25s) + buffer

    // Load todos from localStorage
    let todos = JSON.parse(localStorage.getItem('todos') || '[]');

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function updateCounter() {
        const active = todos.filter(t => !t.completed).length;
        itemsLeft.textContent = active === 1 ? '1 item left' : active + ' items left';
    }

    function updateEmptyState() {
        const filtered = getFilteredTodos();
        if (filtered.length === 0) {
            emptyState.classList.add('visible');
            if (currentFilter === 'all') {
                emptyState.textContent = 'No tasks yet \u2014 add one above!';
            } else if (currentFilter === 'active') {
                emptyState.textContent = 'No active tasks. Great job!';
            } else {
                emptyState.textContent = 'No completed tasks yet.';
            }
        } else {
            emptyState.classList.remove('visible');
        }
    }

    function getFilteredTodos() {
        if (currentFilter === 'active') return todos.filter(t => !t.completed);
        if (currentFilter === 'completed') return todos.filter(t => t.completed);
        return todos;
    }

    function renderList() {
        list.innerHTML = '';
        getFilteredTodos().forEach(function(todo) {
            list.appendChild(buildListItem(todo));
        });
        updateCounter();
        updateEmptyState();
    }

    function buildListItem(todo) {
        const li = document.createElement('li');
        li.dataset.id = todo.id;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-checkbox';
        checkbox.checked = todo.completed;
        checkbox.setAttribute('aria-label', 'Mark complete');

        const span = document.createElement('span');
        span.textContent = todo.text;
        if (todo.completed) span.classList.add('completed');

        checkbox.addEventListener('change', function() {
            todo.completed = checkbox.checked;
            span.classList.toggle('completed', todo.completed);
            saveTodos();
            updateCounter();

            // If a filter is active, re-render after a short delay so the
            // animation plays before the item disappears from the filtered view.
            if (currentFilter !== 'all') {
                setTimeout(renderList, REMOVE_ANIMATION_MS);
            }
        });

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.setAttribute('aria-label', 'Delete task');
        delBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';

        delBtn.addEventListener('click', function() {
            li.classList.add('removing');
            li.addEventListener('animationend', function() {
                todos = todos.filter(t => t.id !== todo.id);
                saveTodos();
                renderList();
            }, { once: true });
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        return li;
    }

    function addTodo() {
        const value = input.value.trim();
        if (!value) return;

        const todo = { id: Date.now().toString() + '-' + (++idCounter), text: value, completed: false };
        todos.push(todo);
        saveTodos();
        renderList();
        input.value = '';
        input.focus();
    }

    addBtn.addEventListener('click', addTodo);

    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') addTodo();
    });

    filterBar.addEventListener('click', function(e) {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderList();
    });

    // Initial render
    renderList();
});
