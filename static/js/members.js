// 监听页面滚动的交互
document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('.sidebar a');
    const contentArea = document.getElementById('content-area');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // 1. 激活状态切换
            document.querySelectorAll('.sidebar li').forEach(li => li.classList.remove('active'));
            this.parentElement.classList.add('active');

            // 2. 平滑滚动到目标
            const targetId = this.getAttribute('data-target');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                contentArea.scrollTo({
                    top: targetSection.offsetTop - contentArea.offsetTop -24,
                    behavior: 'smooth',

                });
            }
        });
    });

    // 监听滚动以切换 active 状态
    const sections = document.querySelectorAll('#content-area section');

    contentArea.addEventListener('scroll', () => {
        let currentId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - contentArea.offsetTop;
            if (contentArea.scrollTop >= sectionTop - 80) {
                currentId = section.getAttribute('id');
            }
        });

        if (currentId) {
            document.querySelectorAll('.sidebar li').forEach(li => li.classList.remove('active'));

            const currentLink = document.querySelector(`.sidebar a[data-target="#${currentId}"]`);
            if (currentLink && currentLink.parentElement) {
                currentLink.parentElement.classList.add('active');
            }
        }
    });
});

// 为所有卡片添加翻转事件，带延迟处理
document.querySelectorAll('.card').forEach(card => {
  let flipTimeout; // 用于存储延迟计时器
  
  card.addEventListener('mouseenter', function() {
    // 清除可能存在的离开计时器，防止冲突
    clearTimeout(flipTimeout);
    
    // 延迟触发翻转，给动画足够时间
    flipTimeout = setTimeout(() => {
      // 随机决定向左或向右翻转
      const flipDirection = Math.random() > 0.5 ? 'left' : 'right';
      this.classList.add(`flipped-${flipDirection}`);
    }, 300); // 150ms延迟，可根据需要调整
  });
  
  card.addEventListener('mouseleave', function() {
    // 清除可能存在的进入计时器
    clearTimeout(flipTimeout);
    
    // 延迟恢复，确保动画流畅
    flipTimeout = setTimeout(() => {
      // 移除翻转类，恢复正面
      this.classList.remove('flipped-left', 'flipped-right');
    }, 150); // 150ms延迟，与进入延迟保持一致
  });
});