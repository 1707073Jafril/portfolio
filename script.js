// Portfolio data
const portfolioData = {
    about: {
        title: "About Me",
        content: `
<p><strong>Md. Jafril Alam</strong></p>
<p>Location: Dhaka, Bangladesh</p>
<p>Email: <a href="mailto:jafrilalamshihab.kuetcse@gmail.com">jafrilalamshihab.kuetcse@gmail.com</a></p>
<p>Phone: +8801866006338</p>
<p>LinkedIn: <a href="https://www.linkedin.com/in/jafrilalam/" target="_blank">linkedin.com/in/jafrilalam</a></p>
<p>GitHub: <a href="https://github.com/1707073Jafril" target="_blank">github.com/1707073Jafril</a></p>
<p></p>
<h3>Professional Summary</h3>
<p>Machine Learning and Software Engineer skilled in developing AI-driven applications, scalable backend systems, and LLM-powered solutions. Proficient in Python, FastAPI, and deep learning frameworks with expertise in RAG, LangChain, LangGraph, and cloud deployment. Strong foundation in core deep learning algorithms, mathematical modeling, and statistical analysis. Focused on building efficient, production-ready AI systems that enhance user engagement and operational performance.</p>
        `
    },

    experience: {
        title: "Work Experience",
        content: `
<div class="job">
    <div class="job-title">Machine Learning Engineer</div>
    <div class="company">Rokomari.Com, Dhaka, Bangladesh</div>
    <div class="date">Jan 2025 – Present</div>
    <ul>
        <li>Developed and optimized Rokomari ChatBot, improving user interaction and handling over 72% of total conversations (180,000+ sessions)</li>
        <li>Researched and implemented AI Coder using MCP Server and LangGraph</li>
        <li>Conducted R&D on LLM-based homepage product recommendation for enhanced user engagement</li>
        <li>Integrated Text-to-Speech and Speech Synthesis for voice search capabilities</li>
        <li>Led R&D on LLMs and Retrieval-Augmented Generation (RAG) for multi-modal AI</li>
        <li>Built stock prediction models using ML algorithms and historical market data</li>
        <li>Automated review monitoring and Q&A, reducing costs by 10% and response time by 60%</li>
        <li>Led back-end development using FastAPI for scalability</li>
    </ul>
    <div class="tech-stack">Tech Stack: LLM, FastAPI, Pandas, TensorFlow, LangChain, LangGraph, Elasticsearch, Redis, MongoDB, Docker</div>
</div>

<div class="job">
    <div class="job-title">Intern</div>
    <div class="company">Artificial Intelligence Institute of South Carolina, USA</div>
    <div class="date">Mar 2024 – Jul 2024</div>
    <ul>
        <li>Conducted research on LLMs, hallucination optimization, RAG, and NLP</li>
        <li>Developed a web application for data collection and visualization</li>
    </ul>
    <div class="tech-stack">Tech Stack: Python, C++, Flask, PyTorch, LangChain, Vector Database</div>
</div>

<div class="job">
    <div class="job-title">Trainee Machine Learning Engineer</div>
    <div class="company">Bista Solution Inc., Dhaka, Bangladesh</div>
    <div class="date">Jun 2023 – Aug 2023</div>
    <ul>
        <li>Developed chatbot using LLMs to automate user interactions</li>
    </ul>
    <div class="tech-stack">Tech Stack: Python, Django, LangChain, PyTorch, Flask, HTML, CSS, NoSQL Databases</div>
</div>
        `
    },

    education: {
        title: "Education",
        content: `
<div class="job">
    <div class="job-title">B.Sc. in Computer Science and Engineering</div>
    <div class="company">Khulna University of Engineering & Technology, Khulna, Bangladesh</div>
    <div class="date">Graduated: Apr 2023</div>
</div>
        `
    },

    skills: {
        title: "Technical Skills",
        content: `
<div class="skills-grid">
    <div class="skill-category">
        <h4>Programming Languages</h4>
        <p>C, C++, Assembly, Python (Advanced)</p>
    </div>
    
    <div class="skill-category">
        <h4>Frameworks & Tools</h4>
        <p>FastAPI, Django, Flask, Streamlit, LangChain, LangGraph, MCP Server, Hugging Face</p>
    </div>
    
    <div class="skill-category">
        <h4>Machine Learning & AI</h4>
        <p>ML, DL, NLP, GenAI, LLM, scikit-learn, Pandas, NumPy, PyTorch, TensorFlow, Keras, DSPy, OpenCV, LlamaIndex</p>
    </div>
    
    <div class="skill-category">
        <h4>Databases</h4>
        <p>PostgreSQL, MongoDB, Redis, Neo4j, Cassandra, AstraDB</p>
    </div>
    
    <div class="skill-category">
        <h4>Vector Databases</h4>
        <p>ChromaDB, Pinecone, Milvus, Qdrant, Elasticsearch, FAISS</p>
    </div>
    
    <div class="skill-category">
        <h4>DevOps & Cloud</h4>
        <p>Docker, Jenkins, AWS (Basic), Minikube, Kubernetes, Trivy</p>
    </div>
    
    <div class="skill-category">
        <h4>Monitoring & Logging</h4>
        <p>Grafana, Prometheus, Logstash</p>
    </div>
    
    <div class="skill-category">
        <h4>Version Control & OS</h4>
        <p>Git, Linux</p>
    </div>
    
    <div class="skill-category">
        <h4>Soft Skills</h4>
        <p>Communication, Leadership, Adaptability, Teamwork, Writing Research Articles</p>
    </div>
</div>
        `
    },

    projects: {
        title: "Projects",
        content: `
<div class="project-item">
    <div class="project-title">Gen Play – AI-Powered Web App for Seamless Multi-Tasking</div>
    <div class="tech-stack">Tech: LLM, Diffusion, Streamlit, FastAPI, PyTorch, PostgreSQL</div>
    <ul>
        <li>Built dynamic conversational AI agents and document interaction tools</li>
        <li>Added summarization, grammar correction, and AI image generation</li>
    </ul>
</div>

<div class="project-item">
    <div class="project-title">llm-rag</div>
    <div class="tech-stack">Python package integrating LLMs with ChromaDB for RAG</div>
    <p>GitHub: <a href="https://github.com/1707073Jafril/llm-rag" target="_blank">github.com/1707073Jafril/llm-rag</a></p>
    <ul>
        <li>Supports multiple document formats (PDF, DOCX, JSON, CSV)</li>
        <li>Enables efficient querying and vector-based data retrieval</li>
    </ul>
</div>

<div class="project-item">
    <div class="project-title">Code PR Analyzer</div>
    <div class="tech-stack">Tech: Python, MCP Server, LLM, MongoDB</div>
    <p>GitHub: <a href="https://github.com/1707073Jafril/Code-PR-Analyzer" target="_blank">github.com/1707073Jafril/Code-PR-Analyzer</a></p>
    <ul>
        <li>Automates GitHub PR data retrieval and analysis using MCP Server</li>
        <li>Fetches metadata and file changes, storing results in MongoDB</li>
    </ul>
</div>

<div class="project-item">
    <div class="project-title">ATS-Like CV Matching</div>
    <div class="tech-stack">Tech: Django, ML, NLP</div>
    <p>GitHub: <a href="https://github.com/1707073Jafril/ats_like_cv_matching" target="_blank">github.com/1707073Jafril/ats_like_cv_matching</a></p>
    <ul>
        <li>Built web app for recruiters to filter resumes using ML-based algorithms</li>
        <li>Supports automated resume uploads and ranking</li>
    </ul>
</div>
        `
    },

    research: {
        title: "Research & Publications",
        content: `
<div class="paper">
    <div class="project-title">A Deep Neural Network based Model to Forecast Geomagnetic Storm and Observe the Effects of Various Activation Functions</div>
    <p>IEEE International Women in Engineering (WIE) Conference on Electrical and Computer Engineering (WIECON-ECE), 2022</p>
    <p>DOI: <a href="https://doi.org/10.1109/WIECON-ECE57977.2022.10151230" target="_blank">10.1109/WIECON-ECE57977.2022.10151230</a></p>
</div>

<div class="paper">
    <div class="project-title">DeepRegYLab: A Dilated Convolution and Network Design Space Based Image Segmentation Model to Segment Healthy GI Tract of Cancer Patients to Automate Radiotherapy</div>
    <p>IEEE International Conference on Electrical Engineering and Information & Communication Technology (ICEEICT), 2024</p>
    <p>DOI: <a href="https://doi.org/10.1109/ICEEICT.2024.10534368" target="_blank">10.1109/ICEEICT.2024.10534368</a></p>
</div>

<div class="paper">
    <div class="project-title">Automated Gastrointestinal Tract Image Segmentation of Cancer Patient Using LeVit-UNet to Automate Radiotherapy</div>
    <p>IEEE International Conference on Electrical, Computer and Communication Engineering (ECCE), 2023</p>
    <p>DOI: <a href="https://doi.org/10.1109/ECCE57851.2023.10101574" target="_blank">10.1109/ECCE57851.2023.10101574</a></p>
</div>
        `
    },

    achievements: {
        title: "Achievements",
        content: `
<ul>
    <li>Top 6.9% LeetCode solver (50 Days Badge 2024)</li>
    <li>AWS AI & ML Scholarship recipient</li>
    <li>Kaggle Dataset and Notebook Expert</li>
</ul>
        `
    },

    contact: {
        title: "Contact Information",
        content: `
<p>Feel free to reach out to me through any of the following channels:</p>
<p></p>
<ul>
    <li>Email: <a href="mailto:jafrilalamshihab.kuetcse@gmail.com">jafrilalamshihab.kuetcse@gmail.com</a></li>
    <li>Phone: +8801866006338</li>
    <li>LinkedIn: <a href="https://www.linkedin.com/in/jafrilalam/" target="_blank">linkedin.com/in/jafrilalam</a></li>
    <li>GitHub: <a href="https://github.com/1707073Jafril" target="_blank">github.com/1707073Jafril</a></li>
    <li>Location: Dhaka, Bangladesh</li>
</ul>
        `
    }
};

// Command history
let commandHistory = [];
let historyIndex = -1;

// Get DOM elements
const output = document.getElementById('output');
const commandInput = document.getElementById('command-input');
const terminal = document.getElementById('terminal');

// Available commands
const commands = {
    help: () => {
        return `
<h2>Available Commands</h2>
<ul>
    <li><span class="highlight">help</span> - Show this help message</li>
    <li><span class="highlight">about</span> - Display professional summary and contact info</li>
    <li><span class="highlight">experience</span> - Show work experience</li>
    <li><span class="highlight">education</span> - Display education background</li>
    <li><span class="highlight">skills</span> - List technical skills</li>
    <li><span class="highlight">projects</span> - Show project portfolio</li>
    <li><span class="highlight">research</span> - Display research publications</li>
    <li><span class="highlight">achievements</span> - Show achievements and awards</li>
    <li><span class="highlight">contact</span> - Display contact information</li>
    <li><span class="highlight">all</span> - Show complete portfolio</li>
    <li><span class="highlight">clear</span> - Clear the terminal</li>
</ul>
        `;
    },

    about: () => {
        return `<h2>${portfolioData.about.title}</h2>${portfolioData.about.content}`;
    },

    experience: () => {
        return `<h2>${portfolioData.experience.title}</h2>${portfolioData.experience.content}`;
    },

    education: () => {
        return `<h2>${portfolioData.education.title}</h2>${portfolioData.education.content}`;
    },

    skills: () => {
        return `<h2>${portfolioData.skills.title}</h2>${portfolioData.skills.content}`;
    },

    projects: () => {
        return `<h2>${portfolioData.projects.title}</h2>${portfolioData.projects.content}`;
    },

    research: () => {
        return `<h2>${portfolioData.research.title}</h2>${portfolioData.research.content}`;
    },

    achievements: () => {
        return `<h2>${portfolioData.achievements.title}</h2>${portfolioData.achievements.content}`;
    },

    contact: () => {
        return `<h2>${portfolioData.contact.title}</h2>${portfolioData.contact.content}`;
    },

    all: () => {
        let allContent = '';
        for (let key in portfolioData) {
            allContent += `<h2>${portfolioData[key].title}</h2>${portfolioData[key].content}<br>`;
        }
        return allContent;
    },

    clear: () => {
        output.innerHTML = '';
        return '';
    }
};

// Process command
function processCommand(cmd) {
    const trimmedCmd = cmd.trim().toLowerCase();

    // Add command to history
    if (trimmedCmd) {
        commandHistory.push(trimmedCmd);
        historyIndex = commandHistory.length;
    }

    // Display command
    const commandLine = document.createElement('div');
    commandLine.className = 'command-line';
    commandLine.innerHTML = `
        <span class="prompt">visitor@jafril:~$</span>
        <span class="command-text">${cmd}</span>
    `;
    output.appendChild(commandLine);

    // Execute command
    if (trimmedCmd === '') {
        return;
    }

    if (trimmedCmd === 'clear') {
        setTimeout(() => {
            commands.clear();
        }, 100);
        return;
    }

    const resultDiv = document.createElement('div');
    resultDiv.className = 'result';

    if (commands[trimmedCmd]) {
        resultDiv.innerHTML = commands[trimmedCmd]();
    } else {
        resultDiv.innerHTML = `<p class="error">Command not found: ${cmd}</p><p>Type <span class="highlight">'help'</span> to see available commands.</p>`;
    }

    output.appendChild(resultDiv);

    // Scroll to bottom
    terminal.scrollTop = terminal.scrollHeight;
}

// Event listeners
commandInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const cmd = commandInput.value;
        processCommand(cmd);
        commandInput.value = '';
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            commandInput.value = commandHistory[historyIndex];
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            commandInput.value = commandHistory[historyIndex];
        } else {
            historyIndex = commandHistory.length;
            commandInput.value = '';
        }
    } else if (e.key === 'Tab') {
        e.preventDefault();
        const currentInput = commandInput.value.toLowerCase();
        const matchingCommands = Object.keys(commands).filter(cmd =>
            cmd.startsWith(currentInput)
        );
        if (matchingCommands.length === 1) {
            commandInput.value = matchingCommands[0];
        }
    }
});

// Keep input focused
terminal.addEventListener('click', () => {
    commandInput.focus();
});

// Focus input on load
window.addEventListener('load', () => {
    commandInput.focus();
});
