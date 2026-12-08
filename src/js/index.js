(function () {
    const taskCardFrame = document.querySelector('.task-card__frame');
    const buttonAddTask = document.querySelector('.task-list__icon-add-task');
    buttonAddTask.addEventListener('click', (event) => {
        taskCardFrame.classList.add('task-card__frame--visible');
    });

    const buttonCancelTaskCard = document.querySelector('.task-card__button-cancel');
    buttonCancelTaskCard.addEventListener('click', (event) => {
        taskCardFrame.classList.remove('task-card__frame--visible');
    })
})();
