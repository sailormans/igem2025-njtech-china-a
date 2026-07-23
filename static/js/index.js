document.addEventListener("DOMContentLoaded", () => {
  hero();

  window.innerWidth > 425 && about();

  message();

  benefits();

  videoTextAnimation();

  ScrollTrigger.refresh();

});

const hero = () => {
  const heroSection = document.getElementById("hero");
  const title = heroSection.querySelector("h1");
  new Typed("#typed-span", {
    strings: [
      "Covering Multi-Scenario",
      "Pet Bacterial Infections",
      "A Safe and Efficient",
      "Antimicrobial Peptide Dressing"
    ],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1500,
    loop: true,
  });

  const tl = gsap.timeline({ defaults: { ease: Linear.easeNone } })
  tl.to(heroSection, { opacity: 1, duration: 2 })
  tl.from(title, {
    x: -100,
    opacity: 0,
    duration: 1,
    delay: 0.5
  }, "<");

  tl.from(heroSection.querySelectorAll(".seq"), {
    opacity: 0,
    duration: 0.5,
    stagger: 0.9
  }, '>');

  const { chars } = anime.text.split('.dressing', { words: false, chars: true });

  anime.animate(chars, {
    // Property keyframes
    y: [
      { to: '-2.75rem', ease: 'outExpo', duration: 600 },
      { to: 0, ease: 'outBounce', duration: 800, delay: 100 }
    ],
    // Property specific parameters
    rotate: {
      from: '-1turn',
      delay: 0
    },
    delay: anime.stagger(50),
    ease: 'inOutCirc',
    loopDelay: 1000,
    loop: true
  });
}

const about = () => {
  gsap.from('.about__img', {
    scrollTrigger: {
      trigger: '.about',
      start: 'top bottom',
      scrub: 1.9
    },
    yPercent: 80
  })
  gsap.from('.about__img img', {
    scrollTrigger: {
      trigger: '.about',
      start: 'top bottom',
      scrub: 0.9
    },
    scale: 1.6
  })
  gsap.to('.about__txt', {
    scrollTrigger: {
      trigger: '.about__wrapp',
      start: 'top bottom',
      scrub: 0.9
    },
    yPercent: 40
  })

  gsap.to(".section-title__square", {
    scrollTrigger: {
      trigger: ".section-title__square",
      start: "top bottom",
      end: "bottom top",
      scrub: true
    },
    rotation: 360,
    transformOrigin: "50% 50%"
  });

  anime.animate(['feTurbulence', 'feDisplacementMap'], {
    baseFrequency: .05,
    scale: 15,
    alternate: true,
    loop: true
  });

  anime.animate('polygon', {
    points: '64 68.64 8.574 100 63.446 67.68 64 4 64.554 67.68 119.426 100',
    alternate: true,
    loop: true
  });

  const aboutTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".about",
      start: "top 20%",
      end: "bottom top",
      scrub: true,
    },
  });

  aboutTl.to(".about__wrapp", {
    rotate: 7,
    scale: 0.9,
    yPercent: 30,
    ease: "power1.inOut",
  });
}

const message = () => {
  // 拆分文字
  const firstMsgSplit = new SplitText(".first-message", { type: "words" });
  const secMsgSplit = new SplitText(".second-message", { type: "words" });

  gsap.to(firstMsgSplit.words, {
    color: "rgb(44, 79, 207)",
    ease: "power1.in",
    stagger: 1,
    scrollTrigger: {
      trigger: ".message-content",
      start: "top center",
      end: "30% center",
      scrub: true,
    },
  });

  gsap.to(secMsgSplit.words, {
    color: "rgb(44, 79, 207)",
    ease: "power1.in",
    stagger: 1,
    scrollTrigger: {
      trigger: ".second-message",
      start: "top center",
      end: "bottom center",
      scrub: true,
    },
  });

  // ClipPath Reveal
  gsap.timeline({
    scrollTrigger: {
      trigger: ".msg-text-scroll",
      start: "top 50%",
      end: "top 49%",
      toggleActions: "play none reverse none",
    },
  }).to(".msg-text-scroll", {
    duration: 0.8,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    ease: "circ.inOut",
  });
}

function benefits() {
  gsap.from('.benefits__num', {
    x: (i, el) => (1 - parseFloat(el.getAttribute('data-speed'))),
    scrollTrigger: {
      trigger: '.benefits__list',
      start: 'top bottom',
      end: 'top 20%',
      scrub: 1.9,
    }
  })
}

function videoTextAnimation() {
  gsap.from('.video span', {
    y: (i, el) => (1 - parseFloat(el.getAttribute('data-speed'))),
    opacity: 0,
    scrollTrigger: {
      trigger: '.video',
      start: 'top bottom',
      end: 'top top',
      scrub: 1.9,
    }
  })

  if (window.innerWidth > 768) {
    gsap.timeline({
      scrollTrigger: {
        trigger: ".videoAnimation",
        start: "top top",
        end: "180% bottom",
        scrub: 1.2,
        pin: true,
        onUpdate: (self) => {
          const overlay = document.getElementById("video-overlay");
          if (self.progress >= 0.6) {
            overlay.style.display = "none";
          } else {
            overlay.style.display = "flex";
          }
        }
      },
    }).to(".video-box", {
      clipPath: "circle(100% at 50% 50%)",
      ease: "power1.inOut",
    })
  }
}