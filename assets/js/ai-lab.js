(() => {
 const image = document.getElementById('workbenchScreen');
 const labels = ['场次与内容资产', '金句与活动回顾', '理解转译与二次传播'];
 let index = 0;
 function show(delta) { index = (index + delta + labels.length) % labels.length; image.src = 'assets/img/ai-workbench-hd-' + (index + 1) + '.png'; const mobileSource = image.parentElement.querySelector('source'); if (mobileSource) mobileSource.srcset = 'assets/img/mobile/ai-workbench-hd-' + (index + 1) + '.webp'; image.alt = '碰杯LAB 内容工作台 · ' + labels[index]; }
 document.getElementById('workbenchPrev')?.addEventListener('click', () => show(-1));
 document.getElementById('workbenchNext')?.addEventListener('click', () => show(1));
})();
document.querySelectorAll('[data-life-direction]').forEach(button => button.addEventListener('click', () => { const rail = document.getElementById('lifeScreens'); rail.scrollBy({left: Number(button.dataset.lifeDirection) * rail.clientWidth * .8, behavior: 'smooth'}); }));
