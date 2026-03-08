document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const list = document.getElementById('todo-list');

    function createTodoItem(text) {
      const li = document.createElement('li');
      
      // Create Material UI Switch
      const switchDiv = document.createElement('div');
      switchDiv.className = 'mdc-switch';
      
      const switchInput = document.createElement('input');
      switchInput.type = 'checkbox';
      switchInput.className = 'mdc-switch__native-control';
      switchInput.id = 'switch-' + Math.random().toString(36).substr(2, 9);
      
      const track = document.createElement('div');
      track.className = 'mdc-switch__track';
      
      const thumbUnderlay = document.createElement('div');
      thumbUnderlay.className = 'mdc-switch__thumb-underlay';
      
      const thumb = document.createElement('div');
      thumb.className = 'mdc-switch__thumb';
      thumbUnderlay.appendChild(thumb);
      
      switchDiv.appendChild(switchInput);
      switchDiv.appendChild(track);
      switchDiv.appendChild(thumbUnderlay);
      
      const span = document.createElement('span');
      span.textContent = text;
      span.style.flex = '1';
      
      switchInput.onchange = function() {
        span.classList.toggle('completed');
      };
      
      const delBtn = document.createElement('button');
      delBtn.textContent = 'Delete';
      delBtn.className = 'delete-btn';
      delBtn.onclick = function() {
        list.removeChild(li);
      };
      
      li.appendChild(switchDiv);
      li.appendChild(span);
      li.appendChild(delBtn);
      return li;
    }

    addBtn.addEventListener('click', function() {
        const value = input.value.trim();
        if (value) {
            const todoItem = createTodoItem(value);
            list.appendChild(todoItem);
            input.value = '';
            input.focus();
        }
    });

    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            addBtn.click();
        }
    });
});
