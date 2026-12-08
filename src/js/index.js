(function () {
    function clearAndHideTaskCard() {
        const taskCardFrame = document.querySelector('.task-card__frame');
        const taskCardInput = taskCardFrame.querySelector('.task-card__input');
        const taskCardTogglerCheckbox = taskCardFrame.querySelector('.toggler__checkbox');

        taskCardInput.value = '';
        taskCardTogglerCheckbox.checked = false;
        taskCardFrame.classList.remove('task-card__frame--visible');
    }

    const taskCardFrame = document.querySelector('.task-card__frame');
    const buttonAddTask = document.querySelector('.task-list__icon-add-task');
    buttonAddTask.addEventListener('click', (event) => {
        taskCardFrame.classList.add('task-card__frame--visible');
    });

    const buttonCancelTaskCard = document.querySelector('.task-card__button-cancel');
    buttonCancelTaskCard.addEventListener('click', (event) => {
        clearAndHideTaskCard();
    })
})();
