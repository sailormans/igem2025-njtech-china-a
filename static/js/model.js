const links = document.querySelectorAll(".sidebar-list li");
const headings = document.querySelectorAll(".content h2, .content h3");

function updateActiveAndProgress() {
  // 获取内容区域的边界
  const content = document.querySelector('.content');
  if (!content) return;
  
  // 找到当前视口中最顶部的章节
  let currentActiveIndex = -1;
  
  headings.forEach((h2, index) => {
    const rect = h2.getBoundingClientRect();
    
    // 如果章节顶部在视口上方或接近视口顶部，则认为是已访问
    if (rect.top <= window.innerHeight * 0.3) {
      currentActiveIndex = index;
    }
  });
  
  // 确保索引在有效范围内
  currentActiveIndex = Math.max(-1, Math.min(currentActiveIndex, links.length - 1));
  
  // 更新所有链接的状态
  links.forEach((link, index) => {
    if (index <= currentActiveIndex) {
      // 所有已访问的圆点都激活（变色）
      link.classList.add("active");
      // 只有最后一个激活的链接文字才激活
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

// 更新进度条高度
function updateProgressBar(activeIndex) {
  const progressBar = document.querySelector('.progress-bar');
  if (!progressBar) return;
  
  if (activeIndex < 0) {

    progressBar.style.height = '0px';
    return;
  }
  
  // 计算进度条高度
  const activeLink = links[activeIndex];
  const sidebarList = document.querySelector('.sidebar-list');
  
  if (!activeLink || !sidebarList) return;
  
  // 计算激活项底部到侧边栏列表顶部的距离
  const activeLinkRect = activeLink.getBoundingClientRect();
  const sidebarListRect = sidebarList.getBoundingClientRect();
  
  // 如果是最后一个激活项，进度条只延伸到该项的顶部位置，不显示底部延伸
  let progressHeight;
  if (activeIndex === links.length - 1) {

    progressHeight = (activeLinkRect.top - sidebarListRect.top);
  } else {

    progressHeight = (activeLinkRect.bottom - sidebarListRect.top) - 20;
  }
  

  progressBar.style.height = `${Math.max(0, progressHeight)}px`;
}

// 节流函数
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
  
  // 检查导航项和标题数量是否匹配
  if (links.length !== headings.length) {
    console.warn('导航项数量与标题数量不匹配:', {
      links: links.length,
      headings: headings.length
    });
  }
  

  updateActiveAndProgress();
  

  window.addEventListener("scroll", throttle(updateActiveAndProgress, 50));
}


document.addEventListener("DOMContentLoaded", () => {
  initSidebar();
});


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