// ==========================================================================
// TYPEWRITER ANIMATION
// ==========================================================================
class Typewriter {
    constructor(element, words, wait = 3000) {
        this.element = element;
        this.words = words;
        this.txt = '';
        this.wordIndex = 0;
        this.wait = parseInt(wait, 10);
        this.type();
        this.isDeleting = false;
    }

    type() {
        const current = this.wordIndex % this.words.length;
        const fullTxt = this.words[current];

        // Check if deleting
        if (this.isDeleting) {
            // Remove char
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            // Add char
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        // Insert txt into element
        this.element.innerHTML = this.txt;

        // Initial Type Speed
        let typeSpeed = 100;

        if (this.isDeleting) {
            typeSpeed /= 2; // speed up deleting
        }

        // If word is complete
        if (!this.isDeleting && this.txt === fullTxt) {
            // Make pause at end
            typeSpeed = this.wait;
            // Set delete to true
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            // Move to next word
            this.wordIndex++;
            // Pause before typing
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// ==========================================================================
// CUSTOM CURSOR
// ==========================================================================
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const dot = document.querySelector('.custom-cursor-dot');
    
    if (!cursor || !dot) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate cursor smooth lag
    function animateCursor() {
        // Cursor outer circles
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;

        // Cursor dot
        dotX += (mouseX - dotX) * 0.3;
        dotY += (mouseY - dotY) * 0.3;
        dot.style.left = `${dotX}px`;
        dot.style.top = `${dotY}px`;

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Scale on link hover
    const links = document.querySelectorAll('a, button, .quick-btn, input, textarea');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.width = '35px';
            cursor.style.height = '35px';
            cursor.style.borderColor = 'var(--secondary)';
            cursor.style.backgroundColor = 'rgba(var(--secondary-rgb), 0.1)';
            dot.style.backgroundColor = 'var(--primary)';
        });
        link.addEventListener('mouseleave', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.borderColor = 'var(--primary)';
            cursor.style.backgroundColor = 'transparent';
            dot.style.backgroundColor = 'var(--secondary)';
        });
    });
}

// ==========================================================================
// INTERSECTION OBSERVER FOR ACTIVE SECTION NAV
// ==========================================================================
function initScrollObserver() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const options = {
        threshold: 0.3, // trigger when 30% of section is visible
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, options);

    sections.forEach(section => observer.observe(section));
}

// ==========================================================================
// MOBILE MENU TOGGLE
// ==========================================================================
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggleBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!mobileToggle || !navMenu) return;

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });
}

// ==========================================================================
// THEME CONFIGURATION
// ==========================================================================
function initTheme() {
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (!themeToggleBtn) return;

    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// ==========================================================================
// PROJECT DETAILS DATABASE
// ==========================================================================
const projectsDatabase = {
    interio: {
        title: "InterioDesign Recommendation System",
        subtitle: "Gemini API, RAG, NLP, Computer Vision",
        year: "2026",
        demoUrl: "https://interior-design-swart.vercel.app/",
        stats: {
            "Retrieval time": "-35%",
            "Satisfaction": "70%",
            "Participants": "50"
        },
        desc: "Created an AI-based interior design suggestion platform leveraging Retrieval-Augmented Generation (RAG) to generate tailored style recommendations from room images.",
        bullets: [
            "Devised a multimodal architecture using Contrastive Language-Image Pretraining (CLIP) embeddings combined with ChromaDB, enhancing semantic search performance.",
            "Implemented Gemini API for parsing design layout instructions and combining text prompt preferences with computed room visual embeddings.",
            "Decreased overall search retrieval response time by 35% using vectorized indices.",
            "Performed user validation testing with 50 participants, achieving a validated 70% satisfaction score and optimizing recommended item quality through iterative feedback cycles."
        ],
        archNodes: ["Input Room Image", "CLIP Embeddings", "ChromaDB Vector Match", "Gemini API Fusion", "Style Report Output"],
        tags: ["Gemini API", "RAG Systems", "CLIP Embeddings", "ChromaDB", "Computer Vision", "NLP"]
    },
    legal: {
        title: "Legal AI Assistant",
        subtitle: "Python, ChromaDB, Gemini API",
        year: "2025",
        demoUrl: "https://github.com/sjahirahamed/Legal-AI-Assistant",
        stats: {
            "Cases Evaluated": "1,877+",
            "Precision Accuracy": "79.2%",
            "MRR": "0.90"
        },
        desc: "Constructed an intelligent AI assistant capable of interpreting unstructured crime scene narratives and mapping them to appropriate IPC (Indian Penal Code) sections through retrieval-augmented reasoning.",
        bullets: [
            "Orchestrated a highly accurate embeddings workflow and search retrieval mechanism that boosted match precision and sharply reduced false positives.",
            "Configured metadata chunk filters in ChromaDB to restrict searches to specific offense classes.",
            "Validated system performance on 1,877+ historical evaluation cases, attaining 79.2% classification accuracy.",
            "Attained strong information retrieval performance indicators: Recall = 0.84 and Mean Reciprocal Rank (MRR) = 0.90."
        ],
        archNodes: ["Crime Narrative Input", "Text Chunking", "Embedding Engine", "ChromaDB Semantic Search", "Gemini Reasoner & IPC Code"],
        tags: ["Python", "ChromaDB", "Gemini API", "Semantic Search", "Legal NLP", "RAG Evaluation"]
    },
    diet: {
        title: "AI Diet Chart Generator",
        subtitle: "Python, Streamlit, Gemini API",
        year: "2025",
        demoUrl: "https://github.com/sjahirahamed/AI_DIET_CHART",
        stats: {
            "Diet Plans": "47 Assessed",
            "Validated Accuracy": "91%",
            "UI Framework": "Streamlit"
        },
        desc: "Formulated a personal AI-driven nutritional recommendation engine using Gemini, reaching high validated accuracy across diverse diet plans.",
        bullets: [
            "Generated precise, customized meal schedules based on user-inputted biometric metrics, dietary restrictions, and caloric goals.",
            "Devised an interactive Streamlit platform featuring real-time developer analytics and token-secured performance dashboards.",
            "Implemented continuous feedback capture to elevate user insight, tracking user satisfaction and refining diet plan heuristics dynamically.",
            "Achieved a validated accuracy rating of 91% across 47 assessed, expert-reviewed health plans."
        ],
        archNodes: ["User Metrics (Biometric)", "Calorie Calculator", "Gemini API Generator", "Feedback Analytics Loop", "Streamlit Dashboard"],
        tags: ["Python", "Streamlit", "Gemini API", "Nutrition Analytics", "User Feedback Loop"]
    },
    student: {
        title: "Student Performance Indicator",
        subtitle: "Python, ML, Flask",
        year: "2024",
        demoUrl: "https://github.com/sjahirahamed/Student-Performance-Indicator",
        stats: {
            "R² Score": "0.739",
            "RMSE Value": "4.97",
            "Consistency Rating": "85.5/100"
        },
        desc: "Crafted a predictive machine learning system that evaluates student study behaviors, attendance rates, previous achievements, and homework trends to forecast final academic performance.",
        bullets: [
            "Evaluated multivariate student data pipelines using regression algorithms, selecting the best model after hyperparameter tuning.",
            "Conducted rigorous feature engineering on attendance matrices, historical GPA, and study logs.",
            "Produced a streamlined Flask microservice interface enabling immediate score estimation with an efficient and user-centric workflow.",
            "Verified model reliability through rigorous metrics: R² = 0.739, Root Mean Squared Error (RMSE) = 4.97, and an overall consistency rating of 85.5/100."
        ],
        archNodes: ["Student Study Log Data", "Scikit-Learn Pipeline", "ML Regression Engine", "Flask Microservice", "Performance Prediction"],
        tags: ["Python", "Scikit-Learn", "Machine Learning", "Regression Models", "Flask", "Feature Engineering"]
    }
};

function initModals() {
    const modal = document.getElementById('projectModal');
    const modalContent = document.getElementById('modalBodyContent');
    const closeBtn = document.getElementById('modalCloseBtn');
    const projectCards = document.querySelectorAll('.project-card');

    if (!modal || !modalContent || !closeBtn) return;

    function openModal(projectId) {
        const data = projectsDatabase[projectId];
        if (!data) return;

        // Generate stats HTML
        let statsHtml = '';
        for (const [key, val] of Object.entries(data.stats)) {
            statsHtml += `
                <div class="modal-stat-box">
                    <h4>${key}</h4>
                    <p>${val}</p>
                </div>
            `;
        }

        // Generate bullets HTML
        let bulletsHtml = '';
        data.bullets.forEach(bullet => {
            bulletsHtml += `<li>${bullet}</li>`;
        });

        // Generate Architecture Flow HTML
        let archHtml = '';
        data.archNodes.forEach((node, index) => {
            archHtml += `<div class="arch-node ${index === data.archNodes.length - 1 ? 'active' : ''}">${node}</div>`;
            if (index < data.archNodes.length - 1) {
                archHtml += `<div class="arch-arrow">→</div>`;
            }
        });

        // Generate tags HTML
        let tagsHtml = '';
        data.tags.forEach(tag => {
            tagsHtml += `<span>${tag}</span>`;
        });

        // Generate live demo or github button if URL exists
        let demoBtnHtml = '';
        if (data.demoUrl) {
            const isGithub = data.demoUrl.includes('github.com');
            const btnText = isGithub ? 'View GitHub Code' : 'Launch Live Demo';
            const iconSvg = isGithub 
                ? `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`
                : `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;
            
            demoBtnHtml = `
                <div style="margin-top: 1rem; margin-bottom: 1.5rem; display: flex; gap: 1rem;">
                    <a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 0.6rem 1.4rem; font-size: 0.85rem; border-radius: 20px;">
                        <span>${btnText}</span>
                        ${iconSvg}
                    </a>
                </div>
            `;
        }

        modalContent.innerHTML = `
            <div class="project-year" style="position:static; display:inline-block; margin-bottom:1rem;">${data.year}</div>
            <h3 class="modal-project-title">${data.title}</h3>
            <p class="modal-project-subtitle">${data.subtitle}</p>
            ${demoBtnHtml}
            
            <div class="modal-stats">
                ${statsHtml}
            </div>
            
            <h4 class="modal-section-title">Project Overview</h4>
            <p class="modal-desc">${data.desc}</p>
            
            <h4 class="modal-section-title">Key Engineering Tasks</h4>
            <ul class="modal-bullets">
                ${bulletsHtml}
            </ul>
            
            <h4 class="modal-section-title">System Architecture Flow</h4>
            <div class="arch-visual">
                <div class="arch-flow">
                    ${archHtml}
                </div>
            </div>
            
            <h4 class="modal-section-title">Technologies Used</h4>
            <div class="modal-tags">
                ${tagsHtml}
            </div>
        `;

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock background scroll
    }

    projectCards.forEach(card => {
        const btn = card.querySelector('.open-modal-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                const projectId = card.getAttribute('data-project-id');
                openModal(projectId);
            });
        }
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
}

// ==========================================================================
// INTERACTIVE RESUME QUERY TERMINAL
// ==========================================================================
function initTerminal() {
    const input = document.getElementById('terminalInput');
    const output = document.getElementById('terminalOutput');
    const body = document.getElementById('terminalBody');
    const quickBtns = document.querySelectorAll('.quick-btn');

    if (!input || !output || !body) return;

    // Command database
    const commandResponses = {
        help: `Available commands:
  <span class="terminal-highlight">/projects</span>    List details of key technical systems built.
  <span class="terminal-highlight">/skills</span>      Output Jahir's programming skills & tools vector matrix.
  <span class="terminal-highlight">/education</span>   Display university background & performance stats.
  <span class="terminal-highlight">/contact</span>     Show phone, email, and social networks mapping.
  <span class="terminal-highlight">clear</span>        Clear terminal screens.
  
  You can also type questions directly, e.g. "Tell me about RAG", "Do you know Python?"`,
        
        '/projects': `📂 <strong>PROJECT MATRIX DATABASE:</strong>
  
  1. <span class="terminal-highlight">InterioDesign Recommendation System (2026)</span>
     - Multimodal RAG architecture with CLIP & ChromaDB vector database.
     - Reduced retrieval latency by 35%. Validated 70% satisfaction.
     - Live Demo: <a href="https://interior-design-swart.vercel.app/" target="_blank" class="terminal-highlight">interior-design-swart.vercel.app</a>
  
  2. <span class="terminal-highlight">Legal AI Assistant (2025)</span>
     - IPC mapping assistant using Python and Gemini.
     - Accuracy: 79.2%, Recall: 0.84, MRR: 0.90 on 1,877+ test cases.
     - GitHub Code: <a href="https://github.com/sjahirahamed/Legal-AI-Assistant" target="_blank" class="terminal-highlight">github.com/sjahirahamed/Legal-AI-Assistant</a>
  
  3. <span class="terminal-highlight">AI Diet Chart Generator (2025)</span>
     - Caloric recommendation interface with interactive Streamlit analytics.
     - Validated accuracy: 91% across 47 diet plans.
     - GitHub Code: <a href="https://github.com/sjahirahamed/AI_DIET_CHART" target="_blank" class="terminal-highlight">github.com/sjahirahamed/AI_DIET_CHART</a>
  
  4. <span class="terminal-highlight">Student Performance Indicator (2024)</span>
     - Multi-feature predictive learning system using regression.
     - Metrics: R² = 0.739, RMSE = 4.97.
     - GitHub Code: <a href="https://github.com/sjahirahamed/Student-Performance-Indicator" target="_blank" class="terminal-highlight">github.com/sjahirahamed/Student-Performance-Indicator</a>
  
  Type a keyword like <span class="terminal-highlight">"Interio"</span>, <span class="terminal-highlight">"Legal"</span>, <span class="terminal-highlight">"Diet"</span>, or <span class="terminal-highlight">"Student"</span> for specific details on each project.`,
        
        '/skills': `⚡ <strong>CAPABILITIES MATRIX:</strong>
  
  <span class="terminal-highlight">Languages:</span> Python (Scraping, Pandas, NumPy), Java (Core, OOP), SQL.
  <span class="terminal-highlight">ML Algorithms:</span> Linear & Logistic Regression, SVM, K-Means Clustering, PCA, Decision Trees.
  <span class="terminal-highlight">Tools & Libs:</span> Scikit-Learn, NLTK, ChromaDB, Flask, Streamlit, Matplotlib, Seaborn, Git.
  <span class="terminal-highlight">Specialties:</span> RAG systems, Multimodal Architectures, API Integration.`,
        
        '/education': `🎓 <strong>EDUCATION CREDENTIALS:</strong>
  
  - <strong>Panimalar Engineering College, Chennai (April 2026)</strong>
    B.Tech in Artificial Intelligence & Machine Learning
    <span class="terminal-highlight">CGPA: 8.15 / 10</span>
  
  - <strong>BHEL Matriculation Hr. Sec. School, Tamil Nadu (2022)</strong>
    Class XII – HSC
    <span class="terminal-highlight">Percentage: 81%</span>
  
  - <strong>RSK Higher Secondary School, Tamil Nadu (2020)</strong>
    Class X – SSLC
    <span class="terminal-highlight">Percentage: 54%</span>`,
        
        '/contact': `📞 <strong>CONNECT PROTOCOLS:</strong>
  
  - Email: <a href="mailto:jahirahameds04@gmail.com" class="terminal-highlight">jahirahameds04@gmail.com</a>
  - LinkedIn: <a href="https://www.linkedin.com/in/jahirahameds/" target="_blank" class="terminal-highlight">linkedin.com/in/jahirahameds</a>
  - GitHub: <a href="https://github.com/sjahirahamed" target="_blank" class="terminal-highlight">github.com/sjahirahamed</a>
  - Location: Chennai, Tamil Nadu, India`
    };

    function processCommand(cmd) {
        const trimmed = cmd.trim().toLowerCase();
        let reply = "";

        if (trimmed === "") return;

        // Command handler
        if (trimmed === 'clear') {
            output.innerHTML = "";
            return;
        } else if (commandResponses[trimmed]) {
            reply = commandResponses[trimmed];
        } else {
            // Intelligent keyword parsing (simulated NLP mapping)
            if (trimmed.includes('interio') || trimmed.includes('interior') || trimmed.includes('clip') || trimmed.includes('chromadb')) {
                reply = `🔍 <strong>InterioDesign Recommendation System (2026):</strong>
  Jahir developed this system using Gemini API, CLIP, and ChromaDB. It computes multimodal embeddings of room images and coordinates with ChromaDB to select compatible interior design layouts. 
  - Reduced retrieval lag by 35%.
  - User satisfaction rate reached 70% over a validation cohort of 50 users.
  - Live Demo: <a href="https://interior-design-swart.vercel.app/" target="_blank" class="terminal-highlight">interior-design-swart.vercel.app</a>`;
            } else if (trimmed.includes('legal') || trimmed.includes('ipc') || trimmed.includes('crime') || trimmed.includes('court')) {
                reply = `⚖️ <strong>Legal AI Assistant (2025):</strong>
  An AI classifier mapping narrative reports of crimes to the appropriate Indian Penal Code (IPC) sections. Built using Python, ChromaDB, and Gemini API.
  - Performance: Tested on 1,877+ eval cases, yielding 79.2% accuracy.
  - Info retrieval metrics: Recall = 0.84, MRR = 0.90.
  - GitHub Code: <a href="https://github.com/sjahirahamed/Legal-AI-Assistant" target="_blank" class="terminal-highlight">github.com/sjahirahamed/Legal-AI-Assistant</a>`;
            } else if (trimmed.includes('diet') || trimmed.includes('nutrition') || trimmed.includes('streamlit') || trimmed.includes('calories')) {
                reply = `🥗 <strong>AI Diet Chart Generator (2025):</strong>
  Formulated an AI nutrition model using Gemini API and Streamlit to supply meal guidelines based on individual health objectives.
  - Accuracy validated at 91% across 47 distinct dietary regimes.
  - Featured telemetry: Developer feedback and usage analytics dashboards.
  - GitHub Code: <a href="https://github.com/sjahirahamed/AI_DIET_CHART" target="_blank" class="terminal-highlight">github.com/sjahirahamed/AI_DIET_CHART</a>`;
            } else if (trimmed.includes('student') || trimmed.includes('performance') || trimmed.includes('flask') || trimmed.includes('grade')) {
                reply = `📈 <strong>Student Performance Indicator (2024):</strong>
  A predictive modeling system tracking student engagement and scores to forecast academic outcomes. Designed with Scikit-Learn and Flask.
  - Verified performance: R² = 0.739, RMSE = 4.97.
  - GitHub Code: <a href="https://github.com/sjahirahamed/Student-Performance-Indicator" target="_blank" class="terminal-highlight">github.com/sjahirahamed/Student-Performance-Indicator</a>`;
            } else if (trimmed.includes('python') || trimmed.includes('java') || trimmed.includes('code') || trimmed.includes('ml')) {
                reply = `💻 Jahir is highly proficient in Python (expert in data engineering using Pandas and NumPy, alongside Scraping models) and Java (strong foundation in OOP concepts). His Machine Learning kit features Scikit-Learn, regression systems, SVMs, and neural architectures.`;
            } else if (trimmed.includes('cert') || trimmed.includes('udemy') || trimmed.includes('mlops') || trimmed.includes('bootcamp')) {
                reply = `📜 <strong>Certifications Loaded:</strong>
  1. Python Pro Bootcamp (Udemy, Jan-Jul 2024)
  2. Machine Learning, NLP, MLOps Bootcamp (Udemy, Jul 2024 - June 2025)`;
            } else if (trimmed.includes('hi') || trimmed.includes('hello') || trimmed.includes('hey')) {
                reply = `Hello! Jahir-AI Kernel is online. Ask me about Jahir's projects, technical skills, or education by typing commands, or click the quick prompts below.`;
            } else {
                reply = `<span class="terminal-error">Query not resolved by embedded vectors.</span> Try typing <span class="terminal-highlight">help</span> or `/projects` for list of system variables.`;
            }
        }

        // Output formatting
        const cmdBlock = document.createElement('div');
        cmdBlock.innerHTML = `<span class="prompt-symbol">jahir-ai@agent:~$</span> <span>${cmd}</span>`;
        output.appendChild(cmdBlock);

        const replyBlock = document.createElement('div');
        replyBlock.className = 'terminal-reply';
        replyBlock.innerHTML = reply;
        output.appendChild(replyBlock);

        // Scroll to bottom
        body.scrollTop = body.scrollHeight;
    }

    // Input listener
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const val = input.value;
            processCommand(val);
            input.value = "";
        }
    });

    // Quick buttons listener
    quickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.getAttribute('data-cmd');
            processCommand(cmd);
        });
    });
}




// ==========================================================================
// DOCUMENT INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Start Typewriter
    const typewriterElem = document.getElementById('typewriter');
    if (typewriterElem) {
        const words = ["an AI & ML Engineer.", "a RAG Systems Builder.", "a Multimodal Developer.", "a Predictive Model Analyst."];
        new Typewriter(typewriterElem, words, 2500);
    }

    // Init custom cursor
    initCustomCursor();

    // Scroll observers
    initScrollObserver();

    // Mobile Navbar Menu
    initMobileMenu();

    // Light/Dark Theme toggle
    initTheme();

    // Project Modals
    initModals();

    // AI Terminal
    initTerminal();

});
