(() => {
  const switcher = document.querySelector('.switcher');
  const tabs = [...switcher.querySelectorAll('a')];
  const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
  const histories = [...document.querySelectorAll('[data-project-history]')];
  const examples = {
    coord: [
      { label:'派工', title:'主控发起验收', text:'请核对安装包清单的版本号是否与发布标签一致。', mark:'派', time:'14:20' },
      { label:'接手', title:'验收会话已接手', text:'已回执「接手」。现在打开安装包，核对清单里的版本号。', mark:'接', time:'14:23' },
      { label:'回执', title:'主控查看完成回执', text:'验收已完成：插件清单与发布标签的版本一致，可以开放下载。', mark:'完', time:'14:28' }
    ],
    'screen-guide': [
      { label:'选窗口', title:'只分享剪辑窗口', text:'在会话顶部打开「屏幕指导」，选择剪辑窗口，核对截图发往哪个模型，再点「开始观察」。', mark:'选' },
      { label:'看提示', title:'小窗提示下一步', text:'“点击工具栏里的「字幕」。” 如果出现亮框，可以直接点框里的按钮。', mark:'看' },
      { label:'再追问', title:'只想给这一段加怎么办？', text:'在小窗输入问题，或开启语音后按住 Ctrl + Alt + F8 说话。回到原会话还能看到这次追问。', mark:'问' }
    ],
    family: [
      { label:'简报', title:'同一份简报，发给三个模型', text:'周五开放下载。请从首次使用体验评估这个发布方案：上线前最该先准备什么？', mark:'稿' },
      { label:'成员甲', title:'成员甲 · 首次使用', text:'先在新电脑上从头装一遍，把填模型 ID 和密钥的步骤写进指南。', mark:'甲' },
      { label:'成员乙', title:'成员乙 · 反馈入口', text:'先做反馈模板，让用户带上系统、版本号和复现步骤，方便定位问题。', mark:'乙' },
      { label:'成员丙', title:'成员丙 · 回滚预案', text:'前两位漏了回滚：还要定发布后发现问题怎么撤回、怎么通知已经下载的用户。', mark:'丙' },
      { label:'作比较', title:'比较三份回答，再作决定', text:'三份回答各自独立、按选择顺序展示。成员丙补上了大家漏掉的发布风险。', mark:'比' }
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
    histories.forEach(history => { history.hidden = history.dataset.projectHistory !== tabs[index].hash.slice(1); });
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
      // Keep real history entries so Back returns to the previous project and its history.
      if (location.hash !== tab.hash) {
        try { history.pushState(null, '', tab.hash); } catch { location.hash = tab.hash; }
      }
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
  function restoreFromHistory() {
    if (!selectFromHash() && !location.hash) selectProduct(0);
  }
  window.addEventListener('hashchange', restoreFromHistory);
  window.addEventListener('popstate', restoreFromHistory);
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
