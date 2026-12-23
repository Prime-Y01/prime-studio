(() => {
  for (const group of document.querySelectorAll('.tabs')) {
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    if (!tabs.length || panels.some(panel => !panel)) continue;

    function select(index) {
      tabs.forEach((tab, i) => {
        const active = index === i;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[i].hidden = !active;
      });
    }

    tabs.forEach((tab, index) => {
      const panel = panels[index];
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', event => {
        const positions = {
          ArrowRight: (index + 1) % tabs.length,
          ArrowLeft: (index + tabs.length - 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1
        };
        const next = positions[event.key];
        if (!Number.isInteger(next)) return;
        event.preventDefault();
        select(next);
        tabs[next].focus();
      });
    });
    select(0);
    group.hidden = false;
  }

  for (const button of document.querySelectorAll('.copy')) {
    const field = document.getElementById(button.dataset.copy);
    const status = button.closest('.specs').querySelector('[role="status"]');
    button.hidden = false;
    button.addEventListener('click', async () => {
      status.textContent = '';
      let copied = false;
      try {
        await navigator.clipboard.writeText(field.value);
        copied = true;
      } catch {
        // Leave the URL selected for manual copying if both methods fail.
        field.focus();
        field.select();
        try { copied = document.execCommand('copy'); } catch { /* Clipboard unavailable */ }
        if (copied) button.focus();
      }
      status.textContent = copied ? (button.dataset.success || '已复制发布页地址。') : '无法自动复制。地址已选中，请手动复制。';
    });
  }
})();
