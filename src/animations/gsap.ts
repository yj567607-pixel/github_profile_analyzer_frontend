import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// 3D Card tilt effect on mouse move
export function setup3DCard(card: HTMLElement) {
  let bounds: DOMRect;

  const handleMouseEnter = () => {
    bounds = card.getBoundingClientRect();
    card.style.transition = 'none';
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!bounds) return;
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const percentX = (mouseX - centerX) / (bounds.width / 2);
    const percentY = (mouseY - centerY) / (bounds.height / 2);

    const rotateX = -percentY * 8;
    const rotateY = percentX * 8;

    gsap.to(card, {
      duration: 0.4,
      rotateX,
      rotateY,
      transformPerspective: 1000,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(card, {
      duration: 0.6,
      rotateX: 0,
      rotateY: 0,
      transformPerspective: 1000,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  card.addEventListener('mouseenter', handleMouseEnter);
  card.addEventListener('mousemove', handleMouseMove);
  card.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    card.removeEventListener('mouseenter', handleMouseEnter);
    card.removeEventListener('mousemove', handleMouseMove);
    card.removeEventListener('mouseleave', handleMouseLeave);
  };
}

// Hero text animation
export function animateHeroText(element: HTMLElement) {
  const tl = gsap.timeline();
  const items = element.querySelectorAll('.hero-animate');

  tl.from(items, {
    opacity: 0,
    y: 60,
    rotateX: -15,
    stagger: 0.12,
    duration: 1,
    ease: 'power3.out',
  });

  return tl;
}

// Stagger cards entrance
export function animateStaggerCards(elements: HTMLElement[]) {
  gsap.from(elements, {
    opacity: 0,
    y: 50,
    scale: 0.95,
    rotateX: -5,
    stagger: 0.08,
    duration: 0.7,
    ease: 'power3.out',
    transformPerspective: 1000,
  });
}

// Scroll-triggered reveal
export function scrollReveal(element: HTMLElement, options?: { y?: number; delay?: number }) {
  gsap.from(element, {
    opacity: 0,
    y: options?.y || 40,
    duration: 0.8,
    delay: options?.delay || 0,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });
}

// Counter animation
export function animateCounter(element: HTMLElement, target: number, duration = 2) {
  const obj = { value: 0 };
  gsap.to(obj, {
    value: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      element.textContent = Math.floor(obj.value).toLocaleString();
    },
  });
}

// Page transition in
export function pageTransitionIn(element: HTMLElement) {
  gsap.fromTo(
    element,
    { opacity: 0, y: 20, filter: 'blur(10px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' }
  );
}

// Page transition out
export function pageTransitionOut(element: HTMLElement) {
  return gsap.to(element, {
    opacity: 0,
    y: -10,
    filter: 'blur(10px)',
    duration: 0.3,
    ease: 'power2.in',
  });
}

// Floating animation
export function floatAnimation(element: HTMLElement) {
  gsap.to(element, {
    y: -10,
    duration: 2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });
}

// Magnetic pull effect
export function magneticEffect(element: HTMLElement, strength = 0.3) {
  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(element, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    element.removeEventListener('mousemove', handleMouseMove);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
}
