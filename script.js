// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .work-card');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// Progress Bar
const progressBar = document.querySelector('.progress-bar');
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// Typing Effect with Code Animation
const typingTexts = ['"Frontend Developer"', '"Problem Solver"', '"Code Enthusiast"'];
const codeVariations = [
    {
        lines: [
            'function createPortfolio() {',
            '  const skills = [',
            '    "JavaScript",',
            '    "TypeScript",',
            '    "React",',
            '    "Vue.js"',
            '  ];',
            '  ',
            '  return {',
            '    developer: "Frontend",',
            '    experience: "5+ years",',
            '    passion: "Code"',
            '  };',
            '}'
        ]
    },
    {
        lines: [
            'function solveProblem() {',
            '  const approach = [',
            '    "Analyze",',
            '    "Design",',
            '    "Implement",',
            '    "Optimize"',
            '  ];',
            '  ',
            '  return {',
            '    developer: "Problem Solver",',
            '    method: "Systematic",',
            '    result: "Success"',
            '  };',
            '}'
        ]
    },
    {
        lines: [
            'function codeEnthusiast() {',
            '  const interests = [',
            '    "Clean Code",',
            '    "Best Practices",',
            '    "New Technologies",',
            '    "Open Source"',
            '  ];',
            '  ',
            '  return {',
            '    developer: "Code Enthusiast",',
            '    learning: "Continuous",',
            '    passion: "Infinite"',
            '  };',
            '}'
        ]
    }
];

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let isCodeAnimating = false;
const typedTextElement = document.querySelector('.typed-text');
const codeElement = document.getElementById('code-animation');

let codeAnimationTimeout = null;

function animateCode(codeLines) {
    isCodeAnimating = true;
    codeElement.textContent = '';
    let codeLineIndex = 0;
    
    function addCodeLine() {
        if (codeLineIndex < codeLines.length) {
            codeElement.textContent += codeLines[codeLineIndex] + '\n';
            codeLineIndex++;
            codeAnimationTimeout = setTimeout(addCodeLine, 150);
        } else {
            isCodeAnimating = false;
        }
    }
    
    addCodeLine();
}

function typeText() {
    const currentText = typingTexts[currentTextIndex];
    
    if (isDeleting) {
        typedTextElement.textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;
    } else {
        typedTextElement.textContent = currentText.substring(0, currentCharIndex + 1);
        currentCharIndex++;
    }
    
    if (!isDeleting && currentCharIndex === currentText.length) {
        // 텍스트가 완성되면 코드 애니메이션 시작
        if (!isCodeAnimating) {
            const currentCode = codeVariations[currentTextIndex];
            animateCode(currentCode.lines);
        }
        
        setTimeout(() => {
            isDeleting = true;
        }, 2000);
    } else if (isDeleting && currentCharIndex === 0) {
        // 텍스트가 완전히 삭제되면 코드도 지우고 다음 텍스트로
        if (codeAnimationTimeout) {
            clearTimeout(codeAnimationTimeout);
        }
        codeElement.textContent = '';
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
    }
    
    const typingSpeed = isDeleting ? 50 : 100;
    setTimeout(typeText, typingSpeed);
}

// Start code animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // 첫 번째 코드 애니메이션 시작
            const firstCode = codeVariations[0];
            setTimeout(() => {
                animateCode(firstCode.lines);
            }, 500);
            // 타이핑 효과 시작
            typeText();
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// Work Cards Animation
const workCards = document.querySelectorAll('.work-card');
const workObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

workCards.forEach(card => {
    workObserver.observe(card);
});

// Work Card Hover Effect
workCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Number Counter Animation
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    entry.target.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    entry.target.textContent = target;
                    entry.target.classList.add('counted');
                }
            };
            
            updateCounter();
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// Skill Progress Bars Animation
const skillBars = document.querySelectorAll('.skill-progress');
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const width = entry.target.getAttribute('data-width');
            entry.target.style.width = width + '%';
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillsObserver.observe(bar);
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Current Year
document.getElementById('current-year').textContent = new Date().getFullYear();

// Parallax Effect for Hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroCode = document.querySelector('.hero-code');
    if (heroCode && scrolled < window.innerHeight) {
        heroCode.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroCode.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// Text Reveal Animation
const revealElements = document.querySelectorAll('.about-text p, .contact-text');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.2 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// Contact Link Hover Effect
const contactLinks = document.querySelectorAll('.contact-link');
contactLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.style.transform = 'translateX(5px)';
    });
    
    link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateX(0)';
    });
});
