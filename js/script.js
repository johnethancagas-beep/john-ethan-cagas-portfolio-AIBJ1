
document.addEventListener("DOMContentLoaded", () => {
    const loading = document.getElementById("loading");
    const error = document.getElementById("error");
    const portfolioContent = document.getElementById("portfolioContent");

    // Load portfolio information from the JSON file
    async function loadPortfolio() {
        try {
            const response = await fetch("data/portfolio.json");

            if (!response.ok) {
                throw new Error("Unable to load portfolio.json");
            }

            const data = await response.json();

            renderPortfolio(data);

            loading.hidden = true;
            portfolioContent.hidden = false;

            initializeFeatures();

        } catch (err) {
            loading.hidden = true;
            error.hidden = false;
            error.textContent =
                "Unable to load your portfolio. Please check your JSON file and run the website using Live Server.";
            console.error("Portfolio loading error:", err);
        }
    }

    // Display all portfolio information
    
function renderPortfolio(data) {
    const personal = data.personalInfo;

    renderHero(personal);
    renderAbout(personal);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderEducation(data.education);
    renderContact(data.contact, data.socialLinks);
    renderFooter(personal);
}


    // HOME SECTION
    function renderHero(personal) {
        document.getElementById("heroContent").innerHTML = `
            <p class="eyebrow">WELCOME TO MY PORTFOLIO</p>
            <h1>Hi, I'm <span>${personal.name}</span></h1>
            <h2>${personal.title}</h2>
            <p>${personal.introduction}</p>
            <div class="hero-buttons">
                <a href="#projects" class="btn primary-btn">Explore My Work</a>
                <a href="#contact" class="btn secondary-btn">Contact Me</a>
            </div>
            <div class="hero-tags">
                <span>Web Development</span>
                <span>Programming</span>
                <span>Information Technology</span>
            </div>
        `;

        const heroImage = document.getElementById("heroImage");

        if (personal.profileImage) {
            heroImage.innerHTML = `
                <img src="${personal.profileImage}"
                     alt="Profile photo of ${personal.name}"
                     class="profile-image">
            `;

            const image = heroImage.querySelector("img");
            image.addEventListener("error", () => {
                heroImage.innerHTML = `
                    <div class="photo-placeholder">YOUR PHOTO</div>
                `;
            });
        }
    }

    // ABOUT SECTION
    function renderAbout(personal) {
        document.getElementById("aboutContent").innerHTML = `
            <div class="about-card">
                <h3>${personal.name}</h3>
                <p>${personal.about}</p>
                <p><strong>Location:</strong> ${personal.location}</p>
            </div>
        `;
    }

    // SKILLS SECTION
    function renderSkills(skills) {
        const container = document.getElementById("skillsContainer");

        container.innerHTML = skills.map(skill => `
            <div class="skill-card">
                <h3>${skill.category}</h3>
                <ul>
                    ${skill.items.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>
        `).join("");
    }

    // PROJECTS SECTION
    function renderProjects(projects) {
        const container = document.getElementById("projectsContainer");
        const filter = document.getElementById("projectFilter");

        const categories = [...new Set(projects.map(project => project.category))];

        filter.innerHTML = `
            <option value="all">All Projects</option>
            ${categories.map(category =>
                `<option value="${category}">${category}</option>`
            ).join("")}
        `;

        function displayProjects(projectList) {
            if (projectList.length === 0) {
                container.innerHTML = `<p class="empty-message">No projects found.</p>`;
                return;
            }

            container.innerHTML = projectList.map(project => `
                <article class="project-card">
                    <img src="${project.image}"
                         alt="Screenshot of ${project.title}"
                         class="project-image"
                         onerror="this.style.display='none'">

                    <div class="project-info">
                        <span class="project-category">${project.category}</span>
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>

                        <div class="technology-list">
                            ${project.technologies.map(tech =>
                                `<span>${tech}</span>`
                            ).join("")}
                        </div>

                        ${project.link ? `
                            <a href="${project.link}"
                               class="project-link"
                               target="_blank"
                               rel="noopener noreferrer">
                               View Project ↗
                            </a>
                        ` : ""}
                    </div>
                </article>
            `).join("");
        }

        function filterProjects() {
            const searchText =
                document.getElementById("projectSearch").value.toLowerCase();

            const selectedCategory = filter.value;

            const filtered = projects.filter(project => {
                const matchesSearch =
                    project.title.toLowerCase().includes(searchText) ||
                    project.description.toLowerCase().includes(searchText) ||
                    project.technologies.join(" ").toLowerCase().includes(searchText);

                const matchesCategory =
                    selectedCategory === "all" ||
                    project.category === selectedCategory;

                return matchesSearch && matchesCategory;
            });

            displayProjects(filtered);
        }

        document.getElementById("projectSearch")
            .addEventListener("input", filterProjects);

        filter.addEventListener("change", filterProjects);

        displayProjects(projects);
    }

    // EDUCATION SECTION
    function renderEducation(education) {
        document.getElementById("educationContainer").innerHTML =
            education.map(item => `
                <div class="education-card">
                    <h3>${item.degree}</h3>
                    <h4>${item.school}</h4>
                    <p>${item.location}</p>
                    <span>${item.period}</span>
                    ${item.achievement ? `<p>${item.achievement}</p>` : ""}
                </div>
            `).join("");
    }

    // CONTACT SECTION
    function renderContact(contact, socialLinks) {
        document.getElementById("contactContent").innerHTML = `
            <div class="contact-card">
                <p>${contact.message}</p>
                <p><strong>Email:</strong>
                    <a href="mailto:${contact.email}">${contact.email}</a>
                </p>
                ${contact.phone ? `
                    <p><strong>Phone:</strong> ${contact.phone}</p>
                ` : ""}
            </div>
        `;

        document.getElementById("socialLinks").innerHTML =
            socialLinks
                .filter(social => social.url && social.url.trim() !== "")
                .map(social => `
                    <a href="${social.url}"
                       target="_blank"
                       rel="noopener noreferrer">
                        ${social.name}
                    </a>
                `).join("");
    }

    // FOOTER
    function renderFooter(personal) {
        document.getElementById("footerText").textContent =
            `© ${new Date().getFullYear()} ${personal.name}. All Rights Reserved.`;
    }

    // WEBSITE INTERACTIONS
    function initializeFeatures() {
        const menuToggle = document.getElementById("menuToggle");
        const navLinks = document.getElementById("navLinks");

        // Mobile navigation
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        // Dark and light theme
        const themeToggle = document.getElementById("themeToggle");

        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");

            themeToggle.textContent =
                document.body.classList.contains("light-theme") ? "☾" : "☀";
        });

        // Back to top button
        const backToTop = document.getElementById("backToTop");

        window.addEventListener("scroll", () => {
            backToTop.classList.toggle("visible", window.scrollY > 300);
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        // Highlight active navigation section
        const sections = document.querySelectorAll("main section");
        const navItems = navLinks.querySelectorAll("a");

        window.addEventListener("scroll", () => {
            let currentSection = "";

            sections.forEach(section => {
                if (window.scrollY >= section.offsetTop - 150) {
                    currentSection = section.id;
                }
            });

            navItems.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentSection}`
                );
            });
        });
    }

    // Start the website
    loadPortfolio();
});
