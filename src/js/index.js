(function () {
    window.tasks = [];

    let editingId = null;

    const taskListContainer = document.querySelector('.task-list__main-container');
    const taskListItemTemplate = document.querySelector('.task-list-item--template');

    const taskCardFrame = document.querySelector('.task-card__frame');
    const taskCardInput = taskCardFrame.querySelector('.task-card__input');
    const taskCardTogglerCheckbox = taskCardFrame.querySelector('.toggler__checkbox');

    const buttonAddTask = document.querySelector('.task-list__icon-add-task');
    const buttonCancelTaskCard = taskCardFrame.querySelector('.task-card__button-cancel');
    const buttonSaveTaskCard = taskCardFrame.querySelector('.task-card__button-save');

    function showTaskCard(taskId) {
        editingId = taskId;

        if (taskId === null) {
            taskCardInput.value = '';
            taskCardTogglerCheckbox.checked = false;
        } else {
            const task = window.tasks.find(task => task.id === taskId);
            if (!task) {
                console.error('Error: task card was opened for editing some task, but such task does not exist!');
                return;
            }
            taskCardInput.value = task.title;
            taskCardTogglerCheckbox.checked = task.highPriority;
        }
        taskCardFrame.classList.add('task-card__frame--visible');
        taskCardInput.focus();
    }

    function clearAndHideTaskCard() {
        taskCardInput.value = '';
        taskCardTogglerCheckbox.checked = false;
        taskCardFrame.classList.remove('task-card__frame--visible');
        editingId = null;
    }

    function cloneTaskItemElement(newTask) {
        const newTaskElement = taskListItemTemplate.cloneNode(true);
        newTaskElement.classList.remove('task-list-item--template');
        newTaskElement.dataset.id = newTask.id;

        const checkbox = newTaskElement.querySelector('.task-list-item__checkbox');
        const name = newTaskElement.querySelector('.task-list-item__task-name');
        const priority = newTaskElement.querySelector('.task-list-item__high-priority-icon');
        const buttonEdit = newTaskElement.querySelector('.task-list-item__edit-icon');
        const buttonDelete = newTaskElement.querySelector('.task-list-item__delete-icon');

        checkbox.checked = newTask.isDone;
        name.textContent = newTask.title;
        if (newTask.isDone) {
            newTaskElement.classList.add('task-list-item--done');
        }
        if (!newTask.highPriority) {
            priority.style.visibility = 'hidden';
        }

        checkbox.addEventListener('change', (event) => {
            handleTaskDoneCheckbox(newTask.id, event.currentTarget.checked);
        });
        buttonEdit.addEventListener('click', (event) => {
            showTaskCard(newTask.id);
        })
        buttonDelete.addEventListener('click', (event) => {
            deleteTask(newTask.id);
        });
        return newTaskElement;
    }

    function getTaskItemElementByTaskId(taskId) {
        return taskListContainer.querySelector(`.task-list-item[data-id="${taskId}"]`);
    }

    function handleTaskDoneCheckbox(taskId, isDone) {
        const task = window.tasks.find(task => task.id === taskId);
        if (!task) {
            console.error('Error: user toggled done-checkbox inside task, but task with such id does not exist!');
            return;
        }
        task.isDone = isDone;
        const taskItemElement = getTaskItemElementByTaskId(taskId);
        if (!taskItemElement) {
            console.error('Error: user toggled done-checkbox inside task, but task element with such id does not exist!');
            return;
        }
        taskItemElement.classList.toggle('task-list-item--done', isDone);
    }

    function saveTaskFromCard() {
        const title = taskCardInput.value.trim();
        if (!title) {
            console.warn('Warning: unable to add or update task with empty title!');
            return;
        }
        const highPriority = taskCardTogglerCheckbox.checked;
        if (editingId === null) {
            addTask(title, highPriority);
        }
        else {
            updateTask(editingId, title, highPriority);
        }
        clearAndHideTaskCard();
    }

    function addTask(title, highPriority) {
        // not to deal with global integer id generator
        // I will use UUID() as id
        const task = {
            id: window.crypto.randomUUID(),
            title: title,
            highPriority: highPriority,
            isDone: false
        };
        window.tasks.push(task);
        taskListContainer.appendChild(cloneTaskItemElement(task));
    }

    function updateTask(taskId, title, highPriority) {
        const task = window.tasks.find(task => task.id === taskId);
        if (!task) {
            console.error('Error: user wants to update task, but task with such id does not exist!');
            return;
        }
        const taskItemElement = getTaskItemElementByTaskId(taskId);
        if (!taskItemElement) {
            console.error('Error: user wants to update task, but HTMLElement task with such id does not exist!');
            return;
        }

        task.title = title;
        task.highPriority = highPriority;

        taskItemElement.querySelector('.task-list-item__task-name').textContent = title;
        taskItemElement.querySelector('.task-list-item__high-priority-icon').style.visibility = highPriority ? '' : 'hidden';
    }

    function deleteTask(taskId) {
        window.tasks = window.tasks.filter(task => task.id !== taskId);
        getTaskItemElementByTaskId(taskId)?.remove();
    }

    buttonAddTask.addEventListener('click', event => {
        showTaskCard(null);
    });

    buttonCancelTaskCard.addEventListener('click', event => {
        clearAndHideTaskCard();
    });

    buttonSaveTaskCard.addEventListener('click', event => {
       saveTaskFromCard();
    });
})();
