const tabButtons = document.querySelectorAll('.tab-button');
const tabContent = document.querySelectorAll('.tab-content');

for (let button of tabButtons) {
    button.addEventListener('click', (event) => {
        for (let inactiveButtons of tabButtons) {
            inactiveButtons.classList.remove('active');
        }
        for (let inactiveContent of tabContent) {
            inactiveContent.classList.remove('active');
        }
        button.classList.add('active');
        for (let content of tabContent) {
            if (button.dataset.tab === content.id) {
                content.classList.add('active');
            }
        }
    })
}