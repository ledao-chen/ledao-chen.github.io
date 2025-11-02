// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Fetch GitHub Projects
async function fetchGitHubProjects() {
    const username = 'ledao-chen';
    const projectsGrid = document.getElementById('projectsGrid');
    const subtitle = document.querySelector('.projects .section-subtitle');
    
    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch repositories');
        }
        
        const repos = await response.json();
        
        // Filter out forked repos and sort by stars
        const filteredRepos = repos
            .filter(repo => !repo.fork)
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, 6);
        
        if (filteredRepos.length === 0) {
            projectsGrid.innerHTML = '<p class="loading">No projects found. Check back soon!</p>';
            subtitle.textContent = 'Building amazing things...';
            return;
        }
        
        subtitle.textContent = 'Some of my recent work on GitHub';
        projectsGrid.innerHTML = '';
        
        filteredRepos.forEach(repo => {
            const projectCard = createProjectCard(repo);
            projectsGrid.appendChild(projectCard);
        });
        
    } catch (error) {
        console.error('Error fetching GitHub projects:', error);
        projectsGrid.innerHTML = `
            <div class="loading">
                <p>Unable to load projects at the moment.</p>
                <p style="margin-top: 1rem;">
                    <a href="https://github.com/${username}" target="_blank" rel="noopener" style="color: var(--primary-color);">
                        Visit my GitHub profile →
                    </a>
                </p>
            </div>
        `;
        subtitle.textContent = 'Check out my GitHub for more projects';
    }
}

function createProjectCard(repo) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    const icon = getLanguageIcon(repo.language);
    const description = repo.description || 'No description available';
    const language = repo.language || 'Code';
    
    card.innerHTML = `
        <div class="project-header">
            <div class="project-icon">${icon}</div>
        </div>
        <h3>${repo.name}</h3>
        <p>${description}</p>
        <div class="project-tags">
            <span class="tag">${language}</span>
            ${repo.stargazers_count > 0 ? `<span class="tag">⭐ ${repo.stargazers_count}</span>` : ''}
            ${repo.forks_count > 0 ? `<span class="tag">🔀 ${repo.forks_count}</span>` : ''}
        </div>
        <div class="project-links">
            <a href="${repo.html_url}" target="_blank" rel="noopener" class="project-link">
                <i class="fab fa-github"></i>
                View Code
            </a>
            ${repo.homepage ? `
                <a href="${repo.homepage}" target="_blank" rel="noopener" class="project-link">
                    <i class="fas fa-external-link-alt"></i>
                    Live Demo
                </a>
            ` : ''}
        </div>
    `;
    
    return card;
}

function getLanguageIcon(language) {
    const icons = {
        'Python': '<i class="fab fa-python"></i>',
        'JavaScript': '<i class="fab fa-js"></i>',
        'TypeScript': '<i class="fab fa-js"></i>',
        'Java': '<i class="fab fa-java"></i>',
        'C++': '<i class="fas fa-code"></i>',
        'C': '<i class="fas fa-code"></i>',
        'Go': '<i class="fas fa-code"></i>',
        'Rust': '<i class="fas fa-code"></i>',
        'R': '<i class="fas fa-chart-bar"></i>',
        'HTML': '<i class="fab fa-html5"></i>',
        'CSS': '<i class="fab fa-css3-alt"></i>',
        'Jupyter Notebook': '<i class="fas fa-book"></i>',
        'Shell': '<i class="fas fa-terminal"></i>',
    };
    
    return icons[language] || '<i class="fas fa-code"></i>';
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    // Fetch GitHub projects
    fetchGitHubProjects();
    
    // Setup scroll animations
    const animateElements = document.querySelectorAll('.timeline-item, .skill-item, .project-card, .contact-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add active state to navigation based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.style.color = 'var(--text-secondary)';
            });
            if (navLink) {
                navLink.style.color = 'var(--text-primary)';
            }
        }
    });
});

// Typing effect for hero subtitle (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Easter egg: Console message
console.log('%c👋 Hello there!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cLooking for something? Feel free to reach out!', 'font-size: 14px; color: #94a3b8;');
console.log('%cEmail: ledaochen6424@gmail.com', 'font-size: 12px; color: #10b981;');

