// Data Definitions
const JOBS_DATA = [
    { title: "Senior Software Engineer", company: "Google", location: "Bangalore", salary: "₹30L - ₹50L", type: "Full-time", icon: "code" },
    { title: "Frontend Developer", company: "Meta", location: "Remote", salary: "₹25L - ₹40L", type: "Full-time", icon: "layout" },
    { title: "Data Scientist", company: "Amazon", location: "Hyderabad", salary: "₹28L - ₹45L", type: "Full-time", icon: "database" },
    { title: "SDE-1", company: "Microsoft", location: "Bangalore", salary: "₹18L - ₹30L", type: "Full-time", icon: "cpu" },
    { title: "Android Developer", company: "Zomato", location: "Gurgaon", salary: "₹15L - ₹25L", type: "Full-time", icon: "smartphone" },
    { title: "Product Manager", company: "Uber", location: "Bangalore", salary: "₹25L - ₹45L", type: "Full-time", icon: "trello" }
];

const PREP_MODULES = [
    {
        id: 'aptitude',
        title: 'Aptitude',
        items: ['Quantitative', 'Logical Reasoning', 'Verbal Ability'],
        icon: 'bar-chart',
        notes: "Aptitude is the foundation of any technical recruitment process. Focus on speed and accuracy. Topics include Profit & Loss, Time & Work, Speed Distance, etc.",
        practice: ["Work through R.S. Aggarwal", "Practice 20 questions daily", "Take timed mock tests"]
    },
    {
        id: 'dsa',
        title: 'DSA',
        items: ['Arrays', 'Linked Lists', 'Trees', 'DP'],
        icon: 'code-2',
        notes: "Data Structures are the building blocks of efficient algorithms. Mastery of Big O notation and standard data structures is required for FAANG interviews.",
        practice: ["Solve 100+ LeetCode problems", "Implement every DS from scratch", "Participate in Weekly Contests"]
    },
    {
        id: 'technical',
        title: 'Technical',
        items: ['OS', 'DBMS', 'Computer Networks'],
        icon: 'settings',
        notes: "Core computer science subjects. Expect questions on Process Scheduling (OS), SQL queries and Normalization (DBMS), and OSI layers (CN).",
        practice: ["Review standard GATE questions", "Write SQL queries for complex joins", "Draw OSI layer diagrams"]
    },
    {
        id: 'hr',
        title: 'HR Interview',
        items: ['Leadership', 'Behavioral', 'Situation-based'],
        icon: 'users',
        notes: "The final hurdle. Be prepared with the STAR method (Situation, Task, Action, Result) for behavioral questions.",
        practice: ["Prepare 'Tell me about yourself'", "Research company values", "Mock interview with a friend"]
    }
];

const DSA_SHEET = [
    {
        topic: "Arrays", problems: [
            { name: "Two Sum", difficulty: "Easy", link: "#" },
            { name: "Maximum Subarray", difficulty: "Medium", link: "#" },
            { name: "3Sum", difficulty: "Medium", link: "#" },
            { name: "Merge Intervals", difficulty: "Medium", link: "#" }
        ]
    },
    {
        topic: "Strings", problems: [
            { name: "Valid Palindrome", difficulty: "Easy", link: "#" },
            { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", link: "#" },
            { name: "Valid Anagram", difficulty: "Easy", link: "#" }
        ]
    },
    {
        topic: "Linked List", problems: [
            { name: "Reverse Linked List", difficulty: "Easy", link: "#" },
            { name: "Detect Cycle", difficulty: "Medium", link: "#" },
            { name: "Merge Two Sorted Lists", difficulty: "Easy", link: "#" }
        ]
    },
    {
        topic: "Dynamic Programming", problems: [
            { name: "Climbing Stairs", difficulty: "Easy", link: "#" },
            { name: "Coin Change", difficulty: "Medium", link: "#" },
            { name: "Longest Common Subsequence", difficulty: "Medium", link: "#" }
        ]
    }
];

const COMPANIES_DATA = [
    { name: "TCS", pattern: "Aptitude + Coding + Interview", syllabus: "English, Math, Basic Coding", eligibility: "60% throughout" },
    { name: "Infosys", pattern: "Analytical + Puzzle + Technical", syllabus: "Puzzles, Pseudo-code, DBMS", eligibility: "6.5 CGPA" },
    { name: "Accenture", pattern: "Cognitive + Technical + Coding", syllabus: "Cloud, Networking, MS Office", eligibility: "No active backlogs" },
    { name: "Wipro", pattern: "Quants + Logical + Coding", syllabus: "OOPs, Data Structures, Linux", eligibility: "60% in 10th/12th" },
    { name: "Capgemini", pattern: "Game Based + Pseudo Code", syllabus: "Game UI, Logic, C/C++", eligibility: "Simple Graduation" }
];

// Router and View Management
function navigateTo(view) {
    const mainContent = document.getElementById('main-content');

    // Update active state in nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.textContent.toLowerCase() === view) item.classList.add('active');
        if (view === 'home' && item.textContent === 'Home') item.classList.add('active');
    });

    switch (view) {
        case 'home':
            renderHome(mainContent);
            break;
        case 'jobs':
            renderJobs(mainContent);
            break;
        case 'prepare':
            renderPrepare(mainContent);
            break;
        case 'hiring':
            renderHiring(mainContent);
            break;
        case 'dsa':
            renderDSASheet(mainContent);
            break;
        case 'prep-detail':
            const urlParams = new URLSearchParams(window.location.search);
            const moduleId = urlParams.get('id');
            renderPrepDetail(mainContent, moduleId);
            break;
        default:
            renderHome(mainContent);
    }

    // Re-initialize icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Initialize reveal animations
    initReveal();

    window.scrollTo(0, 0);
}

function initReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card, .section-header, .hero-content').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// Views
function renderHome(container) {
    container.innerHTML = `
        <section class="hero">
            <div class="hero-content">
                <h1>Unlock Your <span style="background: linear-gradient(to right, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Dream Career</span></h1>
                <p>Comprehensive platform for job hunting, Interview preparation, and mastering Data Structures & Algorithms.</p>
                <div class="hero-search glass">
                    <i data-lucide="search" style="margin-left: 1rem; color: var(--text-muted);"></i>
                    <input type="text" placeholder="Search for jobs, topics, or companies...">
                    <button class="btn btn-primary">Search</button>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="section-header">
                <h2 class="section-title">Why CareerHub?</h2>
                <p style="color: var(--text-muted)">Everything you need to go from learning to landing a job.</p>
            </div>
            <div class="grid-3">
                <div class="card glass">
                    <div class="card-icon"><i data-lucide="briefcase"></i></div>
                    <h3>Curated Job Portal</h3>
                    <p>Access high-paying tech roles from top companies like Google, Meta, and Amazon.</p>
                </div>
                <div class="card glass">
                    <div class="card-icon"><i data-lucide="book-open"></i></div>
                    <h3>Structured Prep</h3>
                    <p>Notes and practice problems for Aptitude, Technical rounds, and HR interviews.</p>
                </div>
                <div class="card glass">
                    <div class="card-icon"><i data-lucide="code"></i></div>
                    <h3>Master DSA</h3>
                    <p>Topic-wise DSA sheets with handpicked problems to sharpen your problem-solving skills.</p>
                </div>
            </div>
        </section>
    `;
}

function renderJobs(container) {
    container.innerHTML = `
        <section class="section">
            <div class="section-header">
                <h2 class="section-title">Explore Jobs</h2>
                <p style="color: var(--text-muted)">Find the perfect role that matches your skills.</p>
            </div>
            <div class="grid-3">
                ${JOBS_DATA.map(job => `
                    <div class="card glass">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem;">
                            <div class="card-icon"><i data-lucide="${job.icon}"></i></div>
                            <span style="background: rgba(99, 102, 241, 0.2); color: var(--primary); padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.8rem;">${job.type}</span>
                        </div>
                        <h3>${job.title}</h3>
                        <p style="color: white; font-weight: 600; margin-bottom: 0.5rem;">${job.company}</p>
                        <p style="margin-bottom: 1.5rem;"><i data-lucide="map-pin" style="width: 14px; height: 14px; vertical-align: middle;"></i> ${job.location}</p>
                        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--glass-border); pt-1rem; margin-top: 1rem; padding-top: 1rem;">
                            <span style="font-weight: 600; color: var(--accent-emerald);">${job.salary}</span>
                            <button class="btn btn-primary" style="padding: 0.5rem 1rem;">Apply</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

function renderPrepare(container) {
    container.innerHTML = `
        <section class="section">
            <div class="section-header">
                <h2 class="section-title">Preparation Hub</h2>
                <p style="color: var(--text-muted)">Subject-wise notes and practice sheets.</p>
            </div>
            <div class="grid-3">
                ${PREP_MODULES.map(module => `
                    <div class="card glass">
                        <div class="card-icon"><i data-lucide="${module.icon}"></i></div>
                        <h3>${module.title} Prep</h3>
                        <ul style="list-style: none; margin: 1rem 0;">
                            ${module.items.map(item => `
                                <li style="padding: 0.5rem 0; color: var(--text-muted); display: flex; align-items: center; gap: 0.5rem;">
                                    <i data-lucide="check-circle" style="width: 16px; color: var(--accent-emerald);"></i> ${item}
                                </li>
                            `).join('')}
                        </ul>
                        <button class="btn btn-outline" style="width: 100%;" onclick="viewPrepDetail('${module.id}')">Start Learning</button>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

function viewPrepDetail(id) {
    // For local sim, we just update the hash or call render directly
    const mainContent = document.getElementById('main-content');
    renderPrepDetail(mainContent, id);
    if (window.lucide) window.lucide.createIcons();
    initReveal();
    window.scrollTo(0, 0);
}

function renderPrepDetail(container, id) {
    const module = PREP_MODULES.find(m => m.id === id);
    if (!module) return;

    container.innerHTML = `
        <section class="section">
            <div style="margin-bottom: 2rem;">
                <button onclick="navigateTo('prepare')" class="btn btn-outline" style="padding: 0.5rem 1rem; margin-bottom: 2rem;">
                    <i data-lucide="arrow-left" style="width: 16px; vertical-align: middle;"></i> Back to Prepare
                </button>
                <div style="display: flex; align-items: center; gap: 1.5rem; margin-bottom: 3rem;">
                    <div class="card-icon" style="margin-bottom: 0;"><i data-lucide="${module.icon}"></i></div>
                    <h2 class="section-title" style="margin: 0;">${module.title} Preparation</h2>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 3rem;">
                <div class="card glass" style="padding: 2.5rem;">
                    <h3 style="margin-bottom: 1.5rem; color: var(--primary);">Quick Notes</h3>
                    <p style="font-size: 1.1rem; color: var(--text-main); margin-bottom: 2rem;">${module.notes}</p>
                    
                    <h3 style="margin-bottom: 1.5rem; color: var(--secondary);">Top Recommended Resources</h3>
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div style="background: rgba(255,255,255,0.03); padding: 1.5rem; border-radius: 12px; border: 1px solid var(--glass-border);">
                            <h4 style="margin-bottom: 0.5rem; color: var(--accent-blue);">Video Lectures - Basics to Advanced</h4>
                            <p style="color: var(--text-muted);">Complete playlist covering all core concepts in depth.</p>
                        </div>
                        <div style="background: rgba(255,255,255,0.03); padding: 1.5rem; border-radius: 12px; border: 1px solid var(--glass-border);">
                            <h4 style="margin-bottom: 0.5rem; color: var(--accent-emerald);">Cheat Sheets & Formulas</h4>
                            <p style="color: var(--text-muted);">Quick reference guide for last-minute revisions and formulas.</p>
                        </div>
                    </div>
                </div>

                <div class="card glass">
                    <h3 style="margin-bottom: 1.5rem; color: var(--accent-emerald);">Practice Plan</h3>
                    <ul style="list-style: none; display: flex; flex-direction: column; gap: 1rem;">
                        ${module.practice.map(p => `
                            <li style="display: flex; gap: 1rem; align-items: flex-start; color: var(--text-muted);">
                                <i data-lucide="target" style="width: 18px; color: var(--secondary); flex-shrink: 0; margin-top: 3px;"></i>
                                <span>${p}</span>
                            </li>
                        `).join('')}
                    </ul>
                    <button class="btn btn-primary" style="width: 100%; margin-top: 2rem;">Unlock Pro Problems</button>
                </div>
            </div>
        </section>
    `;
}

function renderHiring(container) {
    container.innerHTML = `
        <section class="section">
            <div class="section-header">
                <h2 class="section-title">Hiring Processes</h2>
                <p style="color: var(--text-muted)">Know the exam pattern and syllabus of top companies.</p>
            </div>
            <div class="grid-3">
                ${COMPANIES_DATA.map(company => `
                    <div class="card glass">
                        <h3 style="color: var(--primary); margin-bottom: 1.5rem;">${company.name}</h3>
                        <div style="margin-bottom: 1.5rem;">
                            <label style="font-size: 0.8rem; color: var(--text-muted); display: block; margin-bottom: 0.3rem;">EXAM PATTERN</label>
                            <p style="color: white;">${company.pattern}</p>
                        </div>
                        <div style="margin-bottom: 1.5rem;">
                            <label style="font-size: 0.8rem; color: var(--text-muted); display: block; margin-bottom: 0.3rem;">SYLLABUS</label>
                            <p style="color: white;">${company.syllabus}</p>
                        </div>
                        <div>
                            <label style="font-size: 0.8rem; color: var(--text-muted); display: block; margin-bottom: 0.3rem;">ELIGIBILITY</label>
                            <p style="color: white;">${company.eligibility}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

function renderDSASheet(container) {
    container.innerHTML = `
        <section class="section">
            <div class="section-header">
                <h2 class="section-title">Dedicated DSA Sheet</h2>
                <p style="color: var(--text-muted)">Master DSA topic by topic with curated problems.</p>
            </div>
            <div style="background: var(--bg-card); border-radius: 20px; overflow: hidden; border: 1px solid var(--glass-border);">
                ${DSA_SHEET.map(topic => `
                    <div style="border-bottom: 1px solid var(--glass-border);">
                        <div style="padding: 1.5rem 2rem; background: rgba(255, 255, 255, 0.02); display: flex; justify-content: space-between; align-items: center;">
                            <h3 style="margin: 0; color: var(--secondary);">${topic.topic}</h3>
                            <span style="color: var(--text-muted); font-size: 0.9rem;">${topic.problems.length} Problems</span>
                        </div>
                        <div style="padding: 1rem 2rem;">
                            <table style="width: 100%; border-collapse: collapse;">
                                <thead>
                                    <tr style="text-align: left; color: var(--text-muted); font-size: 0.85rem;">
                                        <th style="padding: 1rem 0;">STATUS</th>
                                        <th style="padding: 1rem 0;">PROBLEM</th>
                                        <th style="padding: 1rem 0;">DIFFICULTY</th>
                                        <th style="padding: 1rem 0;">PRACTICE</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${topic.problems.map(prob => `
                                        <tr style="border-top: 1px solid rgba(255,255,255,0.05);">
                                            <td style="padding: 1rem 0;"><input type="checkbox" style="width: 18px; height: 18px; cursor: pointer;"></td>
                                            <td style="padding: 1rem 0; font-weight: 500;">${prob.name}</td>
                                            <td style="padding: 1rem 0;">
                                                <span style="color: ${prob.difficulty === 'Easy' ? '#10b981' : '#f59e0b'}; font-size: 0.85rem;">${prob.difficulty}</span>
                                            </td>
                                            <td style="padding: 1rem 0;"><a href="${prob.link}" class="btn-outline" style="padding: 0.3rem 0.8rem; border-radius: 6px; text-decoration: none; font-size: 0.85rem;">Solve</a></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

// Initialize
window.navigateTo = navigateTo;
document.addEventListener('DOMContentLoaded', () => {
    navigateTo('home');
});
