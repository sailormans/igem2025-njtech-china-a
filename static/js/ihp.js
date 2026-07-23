
function setupFixedSidebarNavigation() {

  const firstPartMain = document.querySelectorAll('.part-main.row.p-3')[0];
  const secondPartMain = document.querySelectorAll('.part-main.row.p-3')[1];
  
  if (!firstPartMain || !secondPartMain) return;
  
  const firstSidebar = firstPartMain.querySelector('.sidebar');
  const secondSidebar = secondPartMain.querySelector('.sidebar');
  const firstSidebarList = firstSidebar?.querySelector('.sidebar-list');
  const secondSidebarList = secondSidebar?.querySelector('.sidebar-list');
  
  if (!firstSidebarList || !secondSidebarList) return;
  
  const allSections = Array.from(document.querySelectorAll('section[id]'));
  
  const firstNavItems = Array.from(firstSidebarList.querySelectorAll('li'));
  const secondNavItems = Array.from(secondSidebarList.querySelectorAll('li'));
  
  const navMap = new Map();

  firstNavItems.forEach((firstItem, index) => {
    const link = firstItem.querySelector('a');
    if (link) {
      const href = link.getAttribute('href');
      const secondItem = secondNavItems[index];
      
      if (secondItem) {
        navMap.set(href, {
          firstNav: firstItem,
          secondNav: secondItem,
          index: index
        });
      }
    }
  });

  function updateActiveStates() {
    const scrollY = window.scrollY + (window.innerHeight * 0.3); 

    firstNavItems.forEach(item => {
      item.classList.remove('active');
    });
    secondNavItems.forEach(item => {
      item.classList.remove('active');
    });
    
    let activeSection = null;
    let activeDistance = Infinity;

    allSections.forEach(section => {
      const sectionTop = section.offsetTop;
      const distance = Math.abs(sectionTop - scrollY);
      
   
      if (sectionTop <= scrollY && distance < activeDistance) {
        activeDistance = distance;
        activeSection = section;
      }
    });
    
    if (!activeSection && allSections.length > 0) {
      const scrollBottom = window.scrollY + window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      if (scrollBottom >= documentHeight - 100) {
        activeSection = allSections[allSections.length - 1];
      } else {

        activeSection = allSections[0];
      }
    }
    
    if (activeSection) {
      const sectionId = '#' + activeSection.id;
      const navInfo = navMap.get(sectionId);
      
      if (navInfo) {

        navInfo.firstNav.classList.add('active');
        navInfo.secondNav.classList.add('active');
        
        updateVisitedStates(navInfo.index);
      }
    }
  }
  
  function updateVisitedStates(activeIndex) {
    firstNavItems.forEach((item, index) => {
      if (index <= activeIndex) {
        item.classList.add('visited');
      } else {
        item.classList.remove('visited');
      }
    });
    
    secondNavItems.forEach((item, index) => {
      if (index <= activeIndex) {
        item.classList.add('visited');
      } else {
        item.classList.remove('visited');
      }
    });
  }
  
  function setupNavClickHandlers() {
    function handleNavClick(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const targetPosition = targetSection.offsetTop - 80;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        setTimeout(updateActiveStates, 300);
      }
    }
    
    firstNavItems.forEach(item => {
      const link = item.querySelector('a');
      if (link) {
        link.addEventListener('click', handleNavClick);
      }
    });
    
    secondNavItems.forEach(item => {
      const link = item.querySelector('a');
      if (link) {
        link.addEventListener('click', handleNavClick);
      }
    });
  }
  
  function setupStickySidebars() {
    const firstSidebarRect = firstSidebar.getBoundingClientRect();
    const secondSidebarRect = secondSidebar.getBoundingClientRect();
    
    function handleScroll() {
      const scrollY = window.scrollY;
      
      const firstContainerTop = firstPartMain.offsetTop;
      const firstContainerBottom = firstContainerTop + firstPartMain.offsetHeight;
      
      if (scrollY >= firstContainerTop && scrollY <= firstContainerBottom - firstSidebarRect.height - 100) {
        firstSidebar.style.position = 'sticky';
        firstSidebar.style.top = '20px';
      } else {
        firstSidebar.style.position = 'relative';
        firstSidebar.style.top = '0';
      }
      
      const secondContainerTop = secondPartMain.offsetTop;
      const secondContainerBottom = secondContainerTop + secondPartMain.offsetHeight;
      
      if (scrollY >= secondContainerTop && scrollY <= secondContainerBottom - secondSidebarRect.height - 100) {
        secondSidebar.style.position = 'sticky';
        secondSidebar.style.top = '20px';
      } else {
        secondSidebar.style.position = 'relative';
        secondSidebar.style.top = '0';
      }
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
  }
  
  setupNavClickHandlers();
  setupStickySidebars();
  
  setTimeout(updateActiveStates, 100);
  
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(updateActiveStates, 25);
  });
  
  window.addEventListener('resize', () => {
    setTimeout(() => {
      setupStickySidebars();
      updateActiveStates();
    }, 100);
  });
  
  window.addEventListener('load', () => {
    setTimeout(updateActiveStates, 200);
  });
}

const links = Array.from(document.querySelectorAll(".ihpList li")).slice(2);
const headings = Array.from(document.querySelectorAll(".ihpH2"));

function updateActive() {
  const viewport = window.innerHeight * 0.8;
  headings.forEach((h2, index) => {
    const rect = h2.getBoundingClientRect();
    if (rect.top < viewport) {
      links[index].classList.add("active");
    } else {
      links[index].classList.remove("active");
    }
  });
}

const sidebarAnimation = () => {
  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.create({
      trigger: ".ihpList",
      start: "top top",
      endTrigger: ".ihpContent",
      end: "bottom bottom",
      pin: true,
      pinSpacing: false,
    });
  }
}

// Timeline Component JavaScript
// Constants from the original React component
const SVG_COLOR = "#9CA3AF";
const ANIM_COLOR = "#FCD34D";
const SEPARATION = 450;
const STROKE_WIDTH = 2;
const LEFT_BRANCH_X = 13;
const CURVE_LENGTH = 150; 
const DOT_SIZE = 26;

const TIMELINE = [
  {
    type: "checkpoint",
    title: "2024.12.14",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "Project Theme & Material Integration",
    size: "small",
    subtitle: "under the guidance of Dr. Jiang Ling, we identified antimicrobial peptides as the research theme and systematically integrated relevant materials; Dr. Jiang Ling also provided an extremophile bacterial library to support our exploration of new antimicrobial peptides.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/1.webp",
    shouldDrawLine: true,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "2024.12.19",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "Pet Wound Treatment Formulation",
    size: "small",
    subtitle: "Guided by Teacher Sun Yang, we focused on using antimicrobial peptides for pet wound treatment. ",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/2.webp",
    shouldDrawLine: true,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "2024.12.22",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "After a group meeting",
    size: "small",
    subtitle: "with literature - based solution sharing, we chose Cecropin B as the core to develop spray and freeze - dried powder.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/3.webp",
    shouldDrawLine: true,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "2025.03.31",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "diverge",
  },
  {
    type: "checkpoint",
    title: "SBC Expo",
    size: "small",
    subtitle: "we attended a biobased materials conference. Inspired by Teacher Chen Xuejun's lecture, our experimental group later introduced the EDPNG protection mechanism based on Cecropin B via literature research.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/4.webp",
    shouldDrawLine: true,
    alignment: "rightSide",
  },
  {
    type: "checkpoint",
    title: "2025.05.01",
    size: "large",
    shouldDrawLine: false,
    alignment: "rightSide",
  },
  {
    type: "checkpoint",
    title: "Pet Owner Survey",
    size: "small",
    subtitle: "We surveyed 100 pet owners on pet injuries and solutions. Learning about high treatment costs and pets' role in emotional comfort, we resolved to make our product affordable.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/5.webp",
    shouldDrawLine: true,
    alignment: "rightSide",
  },
  {
    type: "converge",
  },
  {
    type: "checkpoint",
    title: "2025.07.10",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "Pet Hospital Product Form Research",
    size: "small",
    subtitle: "Over a week, we visited 13 pet hospitals. We found dressings better for pet wounds than spray and learned about high antibacterial drug prices, boosting confidence in our antimicrobial peptide product.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/6.webp",
    shouldDrawLine: true,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "2025.07.22",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "diverge",
  },
  {
    type: "checkpoint",
    title: "Product Form Adjustment Discussion",
    size: "small",
    subtitle: "After pet hospital research, we discussed antimicrobial peptide dressing design with Expert Yin Xin from Sipu Enterprise. We adopted the anionic antioxidant peptide design for dressing development.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/7.webp",
    shouldDrawLine: true,
    alignment: "rightSide",
  },
  {
    type: "checkpoint",
    title: "Antimicrobial Peptide Dressing Design",
    size: "small",
    subtitle: "After literature sorting, we discussed dressing and spray forms with Professor Sun and Guoyuan Bio experts. We switched from spray to dressing for better clinical fit.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/8.webp",
    shouldDrawLine: true,
    alignment: "rightSide",
  },
  {
    type: "converge",
  },
  {
    type: "checkpoint",
    title: "2025.09.01",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "Antimicrobial Peptide Optimization",
    size: "small",
    subtitle: "When Cecropin B results were poor, we consulted Professor Xu Zheng. With his help, we introduced antimicrobial peptide 742 to work with Cecropin B.",
    shouldDrawLine: true,
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/9.webp",
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "2025.09.04",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "diverge",
  },
  {
    type: "checkpoint",
    title: "Antimicrobial Peptide Plasmid Construction & PCR Optimization",
    size: "small",
    subtitle: "When conducting experiments like antimicrobial peptide plasmid construction and PCR amplification, our team encountered issues such as unclear target bands and low recombination efficiency. We consulted Dr. Yang Zhihan, Senior Brother , who provided guidance on optimizing experimental conditions . ",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/10.webp",
    shouldDrawLine: true,
    alignment: "rightSide",
  },
  {
    type: "checkpoint",
    title: "Antimicrobial Peptide Protein Purification & Detection Optimization",
    size: "small",
    subtitle: "During antimicrobial peptide purification, the team optimized purity and chromatographic peaks by increasing Buffer A washes and adjusting the Buffer B gradient. For activity enhancement, Dr. Wang Chengyong is guiding the selection of mutation sites.",
    shouldDrawLine: true,
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/11.webp",
    alignment: "rightSide",
  },
  {
    type: "checkpoint",
    title: "2025.09.11",
    size: "large",
    shouldDrawLine: false,
    alignment: "rightSide",
  },
  {
    type: "checkpoint",
    title: "Antimicrobial Peptide Activity Enhancement & Mutation Site Selection",
    size: "small",
    subtitle: "When enhancing antimicrobial peptide activity, the team struggled with mutation site selection. Professor Junping Zhou advised using AlphaFold to predict 3D structure, molecular docking to simulate target interaction, and optimizing key active site residues for better post-mutation substrate binding.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/12.webp",
    shouldDrawLine: true,
    alignment: "rightSide",
  },
  {
    type: "converge",
  },
  {
    type: "checkpoint",
    title: "2025.09.23",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "the China International Industry Fair (CIIF) 2025",
    size: "small",
    subtitle: "At CIIF 2025, we visited the New Materials Exhibition. We consulted enterprises for antibacterial dressing packaging ideas and will follow up on material research and communication.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/13.webp",
    shouldDrawLine: true,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "2025.09.28",
    size: "large",
    shouldDrawLine: false,
    alignment: "leftSide",
  },
  {
    type: "checkpoint",
    title: "Agricultural Application Exploration",
    size: "small",
    subtitle: "We visited Jiangsu Siweibo Biotechnology Co., Ltd. to introduce our antibacterial technology and discuss using it in their agricultural products.",
    slideImage: "https://static.igem.wiki/teams/5809/ihp/timeline/14.webp",
    shouldDrawLine: true,
    alignment: "leftSide",
  },
];

class TimelineComponent {
  constructor() {
    this.svgWidth = 400;
    this.rightBranchX = 109;
    this.svgContainer = null;
    this.timelineSvg = null;
    this.screenContainer = null;
    this.timeline = null;
    this.duration = 0;
    
    this.init();
  }

  init() {
    this.setupElements();
    this.setupTimeline();
    this.setupScrollTrigger();
  }

  setupElements() {
    this.svgContainer = document.getElementById('timelineSvgContainer');
    this.timelineSvg = document.getElementById('timelineSvg');
    this.screenContainer = document.getElementById('timelineSlides');
    
    if (!this.svgContainer || !this.timelineSvg) {
      console.error('Timeline elements not found');
      return;
    }
  }

  addNodeRefsToItems(timeline) {
    return timeline.map((node, idx) => ({
      ...node,
      next: timeline[idx + 1],
      prev: timeline[idx - 1],
    }));
  }

  generateTimelineSvg(timeline) {
    let index = 1;
    let y = DOT_SIZE / 2;
    const timelineStyle = `<style>.str, .dot{stroke-width: ${STROKE_WIDTH}px}.anim-branch{stroke-dasharray: 186}</style>`;
    let isDiverged = false;

    const timelineSvg = this.addNodeRefsToItems(timeline).reduce((svg, node) => {
      const { type, next } = node;
      let lineY = y;
      let dotY = y + SEPARATION / 2;

      switch (type) {
        case "checkpoint":
          {
            const { shouldDrawLine } = node;

            if (!next) {
              lineY = y - SEPARATION / 2;
            }

            if (!shouldDrawLine) {
              dotY = y;
            }

            if (shouldDrawLine) {
              svg = this.drawLine(node, lineY, index, isDiverged) + svg;
              y = y + SEPARATION;
              index++;
            }

            svg = svg + this.drawDot(node, dotY, isDiverged);
          }
          break;
        case "diverge":
          {
            isDiverged = true;
            svg = this.drawBranch(node, y, index) + svg;
          }
          break;
        case "converge":
          {
            isDiverged = false;
            svg = this.drawBranch(node, y - SEPARATION, index - 1) + svg;
          }
          break;
      }

      return svg;
    }, timelineStyle);

    return timelineSvg;
  }

  getDotString(x, y) {
    return `<rect class='dot' width=${DOT_SIZE} height=${DOT_SIZE} fill='' x=${x - DOT_SIZE / 2} y=${y - DOT_SIZE / 2}></rect><circle cx=${x} cy=${y} r='7' stroke=${SVG_COLOR} class='dot'></circle>`;
  }

  drawDot(timelineNode, y, isDiverged) {
    const { next, alignment } = timelineNode;

    if (next && next.type === "diverge") {
      y = y - CURVE_LENGTH + 6 * DOT_SIZE;
    }

    if (next && next.type === "converge") {
      y = y + CURVE_LENGTH - 6 * DOT_SIZE;
    }

    const dotString = this.getDotString(
      alignment === "leftSide" ? LEFT_BRANCH_X : this.rightBranchX,
      y
    );

    const textString = this.addText(timelineNode, y, isDiverged);

    return `${textString}${dotString}`;
  }

  addText(timelineNode, y, isDiverged) {
    const { title, subtitle, size, image } = timelineNode;

    const offset = isDiverged ? this.rightBranchX : 10;
    const foreignObjectX = DOT_SIZE / 2 + 10 + offset;
    const foreignObjectY = y - DOT_SIZE / 2;
    const foreignObjectWidth = this.svgWidth - (DOT_SIZE / 2 + 10 + offset);

    const titleSizeClass = size === "large" ? "title-large" : "title-small";
    const logoString = image
      ? `<img src='${image}' class='h-8 mb-2' loading='lazy' width='100' height='32' alt='${image}' />`
      : "";
    const subtitleString = subtitle
      ? `<p class='subtitle'>${subtitle}</p>`
      : "";

    return `<foreignObject x=${foreignObjectX} y=${foreignObjectY} width=${foreignObjectWidth} 
        height=${SEPARATION}><div class="timeline-content">${logoString}<p class='${titleSizeClass}'>${title}</p>${subtitleString}</div></foreignObject>`;
  }

  drawLine(timelineNode, y, i, isDiverged) {
    const { alignment, prev, next } = timelineNode;

    const isPrevDiverge = prev && prev.type === "diverge";
    const isNextConverge = next && next.type === "converge";

    const lineY = Math.abs(y + SEPARATION);

    if (isPrevDiverge) {
      return `<line class='str' x1=${LEFT_BRANCH_X} y1=${y} x2=${LEFT_BRANCH_X} y2=${lineY} stroke=${SVG_COLOR} /><line class='str line-${i}' x1=${LEFT_BRANCH_X} y1=${y} x2=${LEFT_BRANCH_X} y2=${lineY} stroke=${ANIM_COLOR} />`;
    }

    if (isNextConverge) {
      return `<line class='str' x1=${LEFT_BRANCH_X} y1=${y} x2=${LEFT_BRANCH_X} y2=${lineY} stroke=${SVG_COLOR} /><line class='str line-${i}' x1=${LEFT_BRANCH_X} y1=${y} x2=${LEFT_BRANCH_X} y2=${lineY} stroke=${ANIM_COLOR} />`;
    }

    const lineX = alignment === "leftSide" ? LEFT_BRANCH_X : this.rightBranchX;

    let str = `<line class='str' x1=${lineX} y1=${y} x2=${lineX} y2=${lineY} stroke=${SVG_COLOR} /><line class='str line-${i}' x1=${lineX} y1=${y} x2=${lineX} y2=${lineY} stroke=${ANIM_COLOR} />`;

    if (isDiverged) {
      const divergedLineX =
        alignment === "leftSide" ? this.rightBranchX : LEFT_BRANCH_X;
      str = str + `<line class='str' x1=${divergedLineX} y1=${y} x2=${divergedLineX} y2=${lineY} stroke=${SVG_COLOR} /><line class='str line-${i}' x1=${divergedLineX} y1=${y} x2=${divergedLineX} y2=${lineY} stroke=${ANIM_COLOR} />`;
    }
    return str;
  }

  drawBranch(timelineNode, y, i) {
    const { type } = timelineNode;

    switch (type) {
      case "diverge":
        return `<path class='str' d='M ${LEFT_BRANCH_X} ${y} C ${LEFT_BRANCH_X} ${y + CURVE_LENGTH / 2} ${this.rightBranchX} ${y + CURVE_LENGTH / 2} ${this.rightBranchX} ${y + CURVE_LENGTH}' stroke=${SVG_COLOR} /><line class='str' x1=${this.rightBranchX} y1=${y + CURVE_LENGTH} x2=${this.rightBranchX} y2=${y + SEPARATION} stroke=${SVG_COLOR} /><path class='str anim-branch branch-${i}' d='M ${LEFT_BRANCH_X} ${y} C ${LEFT_BRANCH_X} ${y + CURVE_LENGTH / 2} ${this.rightBranchX} ${y + CURVE_LENGTH / 2} ${this.rightBranchX} ${y + CURVE_LENGTH}' stroke=${ANIM_COLOR} /><line class='str branch-line-${i}' x1=${this.rightBranchX} y1=${y + CURVE_LENGTH} x2=${this.rightBranchX} y2=${y + SEPARATION} stroke=${ANIM_COLOR} />`;
      case "converge":
        return `<path class='str' d='M ${this.rightBranchX} ${y + SEPARATION - CURVE_LENGTH} C ${this.rightBranchX} ${y + SEPARATION - CURVE_LENGTH + CURVE_LENGTH / 2} ${LEFT_BRANCH_X} ${y + SEPARATION - CURVE_LENGTH + CURVE_LENGTH / 2} ${LEFT_BRANCH_X} ${y + SEPARATION}' stroke=${SVG_COLOR} /><line class='str' x1=${this.rightBranchX} y1=${y} x2=${this.rightBranchX} y2=${Math.abs(y + SEPARATION - CURVE_LENGTH)} stroke=${SVG_COLOR} /><path class='str anim-branch branch-${i}' d='M ${this.rightBranchX} ${y + SEPARATION - CURVE_LENGTH} C ${this.rightBranchX} ${y + SEPARATION - CURVE_LENGTH + CURVE_LENGTH / 2} ${LEFT_BRANCH_X} ${y + SEPARATION - CURVE_LENGTH + CURVE_LENGTH / 2} ${LEFT_BRANCH_X} ${y + SEPARATION}' stroke=${ANIM_COLOR} /><line class='str branch-line-${i}' x1=${this.rightBranchX} y1=${y} x2=${this.rightBranchX} y2=${Math.abs(y + SEPARATION - CURVE_LENGTH)} stroke=${ANIM_COLOR} />`;
      default:
        return "";
    }
  }

  setupTimeline() {
    if (!this.svgContainer || !this.timelineSvg) return;

    // Set SVG width based on container
    this.svgWidth = this.svgContainer.clientWidth;
    if (window.innerWidth <= 768) {
      this.rightBranchX = 70;
    }

    // Calculate total height based on timeline data
    const svgCheckpointItems = TIMELINE.filter(
      (item) => item.type === "checkpoint" && item.shouldDrawLine
    );
    const totalHeight = svgCheckpointItems.length * SEPARATION;
    
    // Set SVG viewBox with calculated dimensions
    this.timelineSvg.setAttribute('viewBox', `0 0 ${this.svgWidth} ${totalHeight}`);

    // Generate and set timeline SVG
    const resultSvgString = this.generateTimelineSvg(TIMELINE);
    this.timelineSvg.innerHTML = resultSvgString;

    // Generate slides
    this.generateSlides();
  }

  generateSlides() {
    if (!this.screenContainer) return;

    const svgCheckpointItems = TIMELINE.filter(
      (item) => item.type === "checkpoint" && item.shouldDrawLine
    );

    const slidesWrapper = document.getElementById('slidesWrapper');
    if (!slidesWrapper) return;

    slidesWrapper.innerHTML = '';

    svgCheckpointItems.forEach((item, index) => {
      const slide = document.createElement('img');
      slide.className = `w-100 position-absolute top-0 object-cover slide-${index + 1}`;
      slide.src = item.slideImage || '';
      slide.alt = item.title;
      slide.style.height = '100%';
      
      if (index === 0) {
        slide.style.opacity = '1';
      } else {
        slide.style.opacity = '0';
      }
      
      slidesWrapper.appendChild(slide);
    });
  }

  setupScrollTrigger() {
    if (typeof gsap === 'undefined' || !ScrollTrigger) {
      console.error('GSAP or ScrollTrigger not loaded');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Create timeline
    this.timeline = gsap.timeline({ defaults: { ease: "none", duration: 0.44 } })
      .addLabel("start");

    const svgCheckpointItems = TIMELINE.filter(
      (item) => item.type === "checkpoint" && item.shouldDrawLine
    );

    let duration;
    let trigger;
    let start;
    let end;
    let additionalConfig = {};

    // Desktop configuration
    if (window.innerWidth > 768) {
      // Set slides animation
      this.setSlidesAnimation(this.timeline);
      
      const platformHeight = this.screenContainer ? 384 : 384;
      trigger = this.screenContainer;
      start = `top ${(window.innerHeight - platformHeight) / 2}`;
      end = `+=${svgCheckpointItems.length * SEPARATION - platformHeight}`;
      additionalConfig = {
        pin: true,
        pinSpacing: true,
      };
      duration = this.timeline.totalDuration() / svgCheckpointItems.length;
    } else {
      // Mobile configuration
      if (this.screenContainer) {
        this.screenContainer.innerHTML = "";
      }
      trigger = this.svgContainer;
      start = "top center";
      end = `+=${svgCheckpointItems.length * SEPARATION}`;
      duration = 3;
    }

    // Create scroll trigger
    ScrollTrigger.create({
      ...additionalConfig,
      trigger,
      start,
      end,
      scrub: 0,
      animation: this.timeline,
    });

    // Animate timeline SVG
    this.animateTimeline(this.timeline, duration);
  }

  setSlidesAnimation(timeline) {
    const svgCheckpointItems = TIMELINE.filter(
      (item) => item.type === "checkpoint" && item.shouldDrawLine
    );

    svgCheckpointItems.forEach((_, index) => {
      if (index !== 0) {
        timeline.fromTo(
          `.slide-${index + 1}`,
          { opacity: 0 },
          { opacity: 1 }
        );
      }

      if (index !== svgCheckpointItems.length - 1) {
        timeline.to(
          `.slide-${index + 1}`,
          {
            opacity: 0,
            delay: 2.35,
          }
        );
      }
    });
  }

  animateTimeline(timeline, duration) {
    let index = 0;

    this.addNodeRefsToItems(TIMELINE).forEach((item) => {
      const { type } = item;

      if (type === "checkpoint" && item.shouldDrawLine) {
        const { next, prev } = item;

        if (prev?.type === "diverge") {
          this.addDivergingBranchLineAnimation(timeline, duration, index);
        } else if (next?.type === "converge") {
          this.addConvergingBranchLineAnimation(timeline, duration, index);
        } else {
          this.addLineSvgAnimation(timeline, duration, index);
        }

        index++;
      }
    });
  }

  addLineSvgAnimation(timeline, duration, index) {
    const startTime = `start+=${duration * index}`;

    timeline.from(
      `.line-${index + 1}`,
      { scaleY: 0, duration, transformOrigin: "top" },
      startTime
    );

    return timeline;
  }

  addDivergingBranchLineAnimation(timeline, duration, index) {
    timeline
      .from(
        `.line-${index + 1}`,
        { scaleY: 0, duration, transformOrigin: "top" },
        `start+=${duration * index}`
      )
      .from(
        `.branch-${index + 1}`,
        { strokeDashoffset: 186, duration: duration - 2 },
        `start+=${duration * index}`
      )
      .from(
        `.branch-line-${index + 1}`,
        { scaleY: 0, duration: duration - 1, transformOrigin: "top" },
        `start+=${duration * (index + 1) - 2}`
      );

    return timeline;
  }

  addConvergingBranchLineAnimation(timeline, duration, index) {
    timeline
      .from(
        `.line-${index + 1}`,
        { scaleY: 0, duration, transformOrigin: "top" },
        `start+=${duration * index}`
      )
      .from(
        `.branch-line-${index + 1}`,
        { scaleY: 0, duration: duration - 1, transformOrigin: "top" },
        `start+=${duration * index}`
      )
      .from(
        `.branch-${index + 1}`,
        { strokeDashoffset: 186, duration: duration - 2 },
        `start+=${duration * (index + 1) - 1}`
      );

    return timeline;
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  setupFixedSidebarNavigation();
  
  new TimelineComponent();
 
  if (document.querySelector('.ihpList')) {
    updateActive();
    window.innerWidth > 425 && sidebarAnimation();
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }
});

// Handle window resize
window.addEventListener('resize', () => {
  setTimeout(() => {
    if (document.querySelector('.ihpList')) {
      updateActive();
      sidebarAnimation();
    }
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }, 100);
});

if (document.querySelector('.ihpList')) {
  window.addEventListener("scroll", updateActive);
}