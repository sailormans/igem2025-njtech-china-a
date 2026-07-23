const links = document.querySelectorAll(".sidebar-list li");
const headings = document.querySelectorAll(".content h2");

function updateActiveAndProgress() {

  const content = document.querySelector('.content');
  if (!content) return;
  

  let currentActiveIndex = -1;
  
  headings.forEach((h2, index) => {
    const rect = h2.getBoundingClientRect();
    

    if (rect.top <= window.innerHeight * 0.3) {
      currentActiveIndex = index;
    }
  });
  
  // 确保索引在有效范围内
  currentActiveIndex = Math.max(-1, Math.min(currentActiveIndex, links.length - 1));
  
  // 更新所有链接的状态
  links.forEach((link, index) => {
    if (index <= currentActiveIndex) {

      link.classList.add("active");

      if (index === currentActiveIndex) {
        link.classList.add("text-active");
      } else {
        link.classList.remove("text-active");
      }
    } else {
      link.classList.remove("active");
      link.classList.remove("text-active");
    }
  });
  
  updateProgressBar(currentActiveIndex);
}

function updateProgressBar(activeIndex) {
  const progressBar = document.querySelector('.progress-bar');
  if (!progressBar) return;
  
  if (activeIndex < 0) {

    progressBar.style.height = '0px';
    return;
  }
  

  const activeLink = links[activeIndex];
  const sidebarList = document.querySelector('.sidebar-list');
  
  if (!activeLink || !sidebarList) return;
  

  const activeLinkRect = activeLink.getBoundingClientRect();
  const sidebarListRect = sidebarList.getBoundingClientRect();

  let progressHeight;
  if (activeIndex === links.length - 1) {
    progressHeight = (activeLinkRect.top - sidebarListRect.top);
  } else {

    progressHeight = (activeLinkRect.bottom - sidebarListRect.top) - 20;
  }

  progressBar.style.height = `${Math.max(0, progressHeight)}px`;
}

function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// 初始化函数
function initSidebar() {

  if (!document.querySelector('.part-main .sidebar')) return;

  updateActiveAndProgress();

  window.addEventListener("scroll", throttle(updateActiveAndProgress, 50));
}

// DOM 内容加载完成后初始化
document.addEventListener("DOMContentLoaded", () => {
  initSidebar();
});

// 页面完全加载后再次初始化，确保所有内容已加载
window.addEventListener('load', () => {
  setTimeout(initSidebar, 100);
});

// 窗口大小改变时重新计算
window.addEventListener('resize', () => {
  if (document.querySelector('.part-main .sidebar')) {
    setTimeout(() => {
      updateActiveAndProgress();
    }, 100);
  }
});

// 页面显示时恢复状态（处理页面从缓存加载的情况）
document.addEventListener('visibilitychange', function() {
  if (!document.hidden) {
    setTimeout(updateActiveAndProgress, 100);
  }
});

// 确保页面返回时状态正确
window.addEventListener('pageshow', function(event) {
  if (event.persisted) {
    setTimeout(updateActiveAndProgress, 100);
  }
});