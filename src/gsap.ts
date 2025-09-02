import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function gsapInit() {
    if (!gsap) {
        const userPhoto = document.querySelector('img');
        if (userPhoto) {
            userPhoto.style.opacity = '1';
        }
    }

    // Image animation
    const imgTimeLine = gsap.timeline();
    imgTimeLine.fromTo(
        'img',
        { opacity: 0, scale: 0.2, y: 600, zIndex: 0 },
        { opacity: 1, y: 600, zIndex: 0 },
    );
    imgTimeLine.to('img', { y: -200, scale: 1 });
    imgTimeLine.to('img', { y: 0, zIndex: 1, duration: 1, ease: 'power3.in' });

    // Name animation
    const namesArray = document.querySelectorAll('.name>*');
    namesArray.forEach((el, index) => {
        gsap.fromTo(el, { y: -1000 }, { y: 0, duration: 1, delay: (index + 0.3) * 0.2 });
    });

    // Description animation
    gsap.fromTo(
        '.info .description',
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, delay: 2.5 },
    );

    // Jobs animation
    ScrollTrigger.batch('.job', {
        onEnter: (batch) =>
            gsap.fromTo(batch, { x: -40, opacity: 0 }, { x: 0, opacity: 1, delay: 0.5 }),
    });

    // h2 animation
    const h2Array = document.querySelectorAll('h2');
    h2Array.forEach((el, index) => {
        gsap.fromTo(
            el,
            { x: -50, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, delay: (index + 1) * 0.25 },
        );
    });

    const contactsText = document.querySelectorAll('.contacts p');
    contactsText.forEach((el, index) => {
        gsap.fromTo(
            el,
            { x: -50, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, delay: (index + 1) * 0.5 },
        );
    });

    const allLinks = document.querySelectorAll('.addition a');
    allLinks.forEach((el, index) => {
        gsap.fromTo(
            el,
            { color: 'inherit' },
            {
                color: 'cornflowerblue',
                duration: 0.5,
                delay: (index + 1) * 0.5,
                ease: 'power3.in',
            },
        );
    });
}
