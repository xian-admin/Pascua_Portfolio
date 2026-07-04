const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const targetId = tab.dataset.target;

    tabs.forEach((item) => item.classList.toggle('active', item === tab));
    panels.forEach((panel) =>
      panel.classList.toggle('active', panel.id === targetId)
    );
  });
});
