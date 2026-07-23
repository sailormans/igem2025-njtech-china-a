function sidebarAnimation() {
 
  const sidebarList = document.querySelector('.sidebar-list');
  const partMain = document.querySelector('.part-main');
  
  if (!sidebarList || !partMain) {
    console.warn('Required elements not found for sidebar animation');
    return false;
  }
  
  try {
    ScrollTrigger.getAll().forEach(trigger => {
      if (trigger.trigger === ".sidebar-list" || trigger.trigger === ".part-main") {
        trigger.kill();
      }
    });
    
    const sidebarListHeight = sidebarList.offsetHeight;
    const partMainHeight = partMain.offsetHeight;

    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
      gsap.fromTo(".progress-bar",
        { height: "0px" },
        {
          height: `${sidebarListHeight}px`,
          ease: "none",
          scrollTrigger: {
            trigger: ".part-main",
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            markers: false,
            invalidateOnRefresh: true
          }
        }
      );
    }
    
    return true;
  } catch (error) {
    console.error('Error in sidebarAnimation:', error);
    return false;
  }
}

function toggleSubmenu(event) {
  event.preventDefault();
  
  const parentLi = this.parentElement;
  const submenu = parentLi.querySelector('.submenu');
  const arrow = parentLi.querySelector('.arrow-icon');

  document.querySelectorAll('.sidebar-list li.has-submenu').forEach(menuItem => {
    if (menuItem !== parentLi) {
      const otherSubmenu = menuItem.querySelector('.submenu');
      const otherArrow = menuItem.querySelector('.arrow-icon');
      
      otherSubmenu.classList.remove('show');
      menuItem.classList.remove('active');
      if (otherArrow) {
        otherArrow.style.transform = 'rotate(0deg)';
      }
    }
  });
  
  if (parentLi.classList.contains('active')) {
    submenu.classList.remove('show');
    parentLi.classList.remove('active');
    if (arrow) {
      arrow.style.transform = 'rotate(0deg)';
    }
  } else {
    submenu.classList.add('show');
    parentLi.classList.add('active');
    if (arrow) {
      arrow.style.transform = 'rotate(90deg)';
    }
  }
}

function initSubmenus() {

  document.querySelectorAll('.sidebar-list li.has-submenu > .circle-link').forEach(link => {
    link.addEventListener('click', toggleSubmenu);
  });
  
  document.querySelectorAll('.submenu-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.stopPropagation();
      e.preventDefault();
      
      const href = this.getAttribute('href');
      const targetElement = document.querySelector(href);
      
      if (targetElement) {
        const targetPosition = targetElement.offsetTop - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        setTimeout(() => {
          updateActive();
        }, 300);
      }
    });
  });
  
  // 处理顶级菜单项点击
  document.querySelectorAll('.sidebar-list > li:not(.has-submenu) > .circle-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const href = this.getAttribute('href');
      const targetElement = document.querySelector(href);
      
      if (targetElement) {
        const targetPosition = targetElement.offsetTop - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        collapseAllSubmenus();
        
        setTimeout(() => {
          updateActive();
        }, 300);
      }
    });
  });
}

// 折叠所有子菜单
function collapseAllSubmenus() {
  document.querySelectorAll('.submenu').forEach(menu => {
    menu.classList.remove('show');
  });
  
  document.querySelectorAll('.sidebar-list li.has-submenu').forEach(menuItem => {
    menuItem.classList.remove('active');
    const arrow = menuItem.querySelector('.arrow-icon');
    if (arrow) {
      arrow.style.transform = 'rotate(0deg)';
    }
  });
}

// 获取所有导航项的详细映射
function getNavigationMap() {
  const allMenuItems = Array.from(document.querySelectorAll(".sidebar-list > li"));
  const menuMap = new Map();
  
  allMenuItems.forEach((item, index) => {
    const link = item.querySelector('.circle-link');
    if (link) {
      const href = link.getAttribute('href');
      menuMap.set(href, {
        element: item,
        index: index,
        isSubmenu: false
      });
    }

    const submenuItems = item.querySelectorAll('.submenu li');
    submenuItems.forEach((subItem, subIndex) => {
      const subLink = subItem.querySelector('.submenu-link');
      if (subLink) {
        const href = subLink.getAttribute('href');
        menuMap.set(href, {
          element: subItem,
          index: index, // 使用父级索引
          isSubmenu: true,
          parentElement: item
        });
      }
    });
  });
  
  return {
    allMenuItems,
    menuMap
  };
}

// 处理子菜单状态的辅助函数
function handleSubmenuState(menuInfo, activeItem, isSubmenuItem) {

  collapseAllSubmenus();
  
  if (isSubmenuItem) {

    const parentItem = menuInfo.parentElement;
    if (parentItem) {
      parentItem.classList.add('active');
      const submenu = parentItem.querySelector('.submenu');
      if (submenu) {
        submenu.classList.add('show');
      }
      const arrow = parentItem.querySelector('.arrow-icon');
      if (arrow) {
        arrow.style.transform = 'rotate(90deg)';
      }
    }
  } else if (activeItem.classList.contains('has-submenu')) {

    activeItem.classList.add('active');
    const submenu = activeItem.querySelector('.submenu');
    if (submenu) {
      submenu.classList.add('show');
    }
    const arrow = activeItem.querySelector('.arrow-icon');
    if (arrow) {
      arrow.style.transform = 'rotate(90deg)';
    }
  }
}

// 获取所有可导航的元素
function getAllNavigableElements() {

  const headings = document.querySelectorAll(".content h2, .content h3");
  const navigableElements = [];
  
  headings.forEach(heading => {
    if (heading.id) {
      navigableElements.push(heading);
    }
  });
  
  return navigableElements;
}

// 更新激活状态函数 
function updateActive() {
  const { allMenuItems, menuMap } = getNavigationMap();
  const navigableElements = getAllNavigableElements();
  
  if (allMenuItems.length === 0 || navigableElements.length === 0) return;

  document.querySelectorAll('.sidebar-list li').forEach(li => {
    li.classList.remove('text-active');
  });

  const scrollPosition = window.scrollY + 100;
  let activeElement = navigableElements[0];
  let activeElementId = null;
  
  for (let i = 0; i < navigableElements.length; i++) {
    const element = navigableElements[i];
    const elementTop = element.offsetTop;
    
    if (elementTop <= scrollPosition) {
      activeElement = element;
      activeElementId = element.id;
    } else {
      break;
    }
  }

  const scrollPositionWithViewport = window.scrollY + window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  if (scrollPositionWithViewport >= documentHeight - 100) {

    activeElement = navigableElements[navigableElements.length - 1];
    activeElementId = activeElement.id;
  }
  
 
  if (activeElementId) {
    const menuInfo = menuMap.get(`#${activeElementId}`);
    
    if (menuInfo) {
      const activeItem = menuInfo.element;
      const activeIndex = menuInfo.index;
      
      updateVisitedStates(activeIndex, allMenuItems);
      
      activeItem.classList.add('text-active');
      
      handleSubmenuState(menuInfo, activeItem, menuInfo.isSubmenu);
      return;
    }
  }
  

  updateVisitedStates(-1, allMenuItems);
}

// 更新已访问状态（圆点颜色）
function updateVisitedStates(activeIndex, allMenuItems) {
  // 首先移除所有visited状态
  document.querySelectorAll('.sidebar-list > li').forEach(li => {
    li.classList.remove('visited');
  });
  
  allMenuItems.forEach((item, index) => {
    if (index <= activeIndex) {
      item.classList.add('visited');
    }
  });
}

// 初始化函数
function init() {

  initSubmenus();

  setTimeout(() => {

    sidebarAnimation();
    
    updateActive();
    

    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }, 100);
  

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      updateActive();
    }, 25);
  });
  

  window.addEventListener('resize', () => {
    setTimeout(() => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
      sidebarAnimation();
      updateActive();
    }, 100);
  });
  

  window.addEventListener('load', () => {
    setTimeout(() => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
      updateActive();
    }, 200);
  });
}


if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}