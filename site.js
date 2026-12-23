(() => {
  const switcher = document.querySelector('.switcher');
  const tabs = [...switcher.querySelectorAll('a')];
  const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
  const examples = {
    coord: [
      { label:'派工', title:'主控发起验收', text:'请核对安装包中的插件版本是否为 0.13.0。', mark:'派', time:'14:20' },
      { label:'接手', title:'验收会话已接手', text:'已回执「接手」。现在打开安装包，核对清单里的版本号。', mark:'接', time:'14:23' },
      { label:'回执', title:'主控查看完成回执', text:'验收已完成：包名与插件清单均为 0.13.0，可以开放下载。', mark:'完', time:'14:28' }
    ],
    family: [
      { label:'选模型', title:'进入 GPT 私聊', text:'导入对应绘图模型后，打开 GPT 或通义千问私聊中的绘图面板。', mark:'画' },
      { label:'加参考图', title:'用图 1 指定配色', text:'输入海报描述，附上配色图。每次可选 0–3 张参考图。', mark:'图' },
      { label:'看结果', title:'私聊收到 1 张海报', text:'提交时，描述和参考图会发送给所选绘图服务。生成成功后，在私聊里查看图片。', mark:'收' }
    ],
    companion: [
      { label:'今日主线', title:'今天线 · 想完成的事', text:'她打算今晚读完借来的小说。这件事进入了今天的主线。' },
      { label:'聊天话题', title:'对话 · 接上今天的主线', text:'你问「晚上打算做什么？」她聊起了那本还剩一章的小说。' },
      { label:'当日日记', title:'日记 · 留下当天的进展', text:'「睡前读完了最后一章，还和你聊了结局。」同一件事留在今天的记录里。' }
    ]
  };

  function arrowIndex(key, index, count) {
    if (key === 'ArrowRight') return (index + 1) % count;
    if (key === 'ArrowLeft') return (index + count - 1) % count;
    if (key === 'Home') return 0;
    if (key === 'End') return count - 1;
    return -1;
  }

  function selectProduct(index) {
    tabs.forEach((tab, i) => {
      const selected = index === i;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
  }

  function selectFromHash() {
    const index = tabs.findIndex(tab => tab.hash === location.hash);
    if (index >= 0) selectProduct(index);
    return index >= 0;
  }

  switcher.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectProduct(index);
      // A local HTML file may not permit history rewriting.
      try { history.replaceState(null, '', tab.hash); } catch { /* selection still works */ }
    });
    tab.addEventListener('keydown', event => {
      if (event.key === ' ') {
        event.preventDefault();
        tab.click();
        return;
      }
      const next = arrowIndex(event.key, index, tabs.length);
      if (next < 0) return;
      event.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    });
  });
  if (!selectFromHash()) selectProduct(0);
  window.addEventListener('hashchange', selectFromHash);
  document.documentElement.classList.add('enhanced');

  for (const bar of document.querySelectorAll('[data-demo]')) {
    const stage = bar.closest('.stage');
    const output = stage.querySelector('[data-steps]');
    const steps = examples[bar.dataset.demo];
    const mark = output.querySelector('.event-icon, .avatar');
    const time = output.querySelector('time');
    output.setAttribute('aria-live', 'polite');
    output.setAttribute('aria-atomic', 'true');
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', '演示步骤');
    const buttons = steps.map((step, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = step.label;
      button.setAttribute('aria-label', `第 ${index + 1} 步，${step.label}`);
      button.addEventListener('click', () => showStep(index));
      button.addEventListener('keydown', event => {
        const next = arrowIndex(event.key, index, steps.length);
        if (next < 0) return;
        event.preventDefault();
        buttons[next].focus();
        showStep(next);
      });
      bar.append(button);
      return button;
    });
    function showStep(index) {
      const step = steps[index];
      output.querySelector('b').textContent = step.title;
      output.querySelector('p').textContent = step.text;
      if (mark) mark.textContent = step.mark;
      if (time) time.textContent = time.dateTime = step.time;
      stage.dataset.step = index;
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    }
    showStep(0);
    bar.hidden = false;
  }
})();
