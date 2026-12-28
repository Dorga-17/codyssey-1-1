/* ========================================
   1. DOM Elements
======================================== */

const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#primary-nav");
const navLinks = document.querySelectorAll(".nav-list a");

const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle.querySelector("span");
const root = document.documentElement;

const siteHeader = document.querySelector(".site-header");
const scrollTopButton = document.querySelector("#scroll-top");

const contactForm = document.querySelector("#contact-form");
const contactFields = contactForm.querySelectorAll("input, textarea");
const formStatus = document.querySelector("#form-status");

const submitButton = contactForm.querySelector(
    'button[type="submit"]'
);

const projectsGrid = document.querySelector("#projects-grid");
const projectsLoading = document.querySelector("#projects-loading");
const projectsError = document.querySelector("#projects-error");
const projectsEmpty = document.querySelector("#projects-empty");
const projectCount = document.querySelector("#project-count");
const retryButton = document.querySelector("#retry-button");
const projectsPagination = document.querySelector("#projects-pagination");

const githubProfileLink = document.querySelector("#github-profile-link");
const footerGithubLink = document.querySelector("#footer-github-link");

const categoryButtons = document.querySelectorAll(
    ".category-filter .filter-button"
);

const languageFilter = document.querySelector("#language-filter");

const prevPageButton = document.querySelector("#prev-page");
const nextPageButton = document.querySelector("#next-page");
const currentPageDisplay = document.querySelector("#current-page");


/* ========================================
   2. Mobile Navigation
======================================== */

// Toggle mobile menu

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );
});


// Close mobile menu when a link is clicked

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "메뉴 열기");
    });
});


/* ========================================
   3. Theme Management
======================================== */

// System color scheme

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);


// Central application state

const STATE = {
    savedTheme: localStorage.getItem("theme"),
    currentTheme: "light",
    isSubmitting: false,
    repositories: [],
    projectsState: "loading",
    selectedCategory: "all",
    selectedLanguage: "all",
    currentPage: 1
};

STATE.currentTheme =
    STATE.savedTheme === "dark" || STATE.savedTheme === "light"
        ? STATE.savedTheme
        : systemTheme.matches ? "dark" : "light";


// Apply theme

const applyTheme = (theme) => {
    root.dataset.theme = theme;

    const isDark = theme === "dark";

    root.classList.toggle("dark-mode", isDark);

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "라이트 모드 전환" : "다크 모드 전환"
    );
};


// Initialize theme

applyTheme(STATE.currentTheme);


// Toggle theme and save preference

themeToggle.addEventListener("click", () => {
    STATE.currentTheme =
        STATE.currentTheme === "dark" ? "light" : "dark";

    STATE.savedTheme = STATE.currentTheme;

    localStorage.setItem("theme", STATE.currentTheme);

    applyTheme(STATE.currentTheme);
});


// Follow system theme changes

systemTheme.addEventListener("change", (event) => {
    if (STATE.savedTheme === "dark" || STATE.savedTheme === "light") {
        return;
    }

    STATE.currentTheme = event.matches ? "dark" : "light";

    applyTheme(STATE.currentTheme);
});


/* ========================================
   4. Scroll Interactions
======================================== */

// Scroll thresholds

const HEADER_SCROLL_THRESHOLD = 60;
const TOP_BUTTON_THRESHOLD = 300;


// Update UI based on scroll position

const updateScrollUI = () => {
    const scrollPosition = window.scrollY;

    // Header background

    if (scrollPosition >= HEADER_SCROLL_THRESHOLD) {
        siteHeader.classList.add("scrolled");
    } else {
        siteHeader.classList.remove("scrolled");
    }

    // Scroll top button visibility

    scrollTopButton.hidden =
        scrollPosition < TOP_BUTTON_THRESHOLD;
};


// Listen for scroll events

window.addEventListener("scroll", updateScrollUI);


// Initialize scroll state

updateScrollUI();


// Scroll to the top

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0
    });
});


/* ========================================
   5. Scroll Reveal Animation
======================================== */

// Select animation targets

const revealTargets = document.querySelectorAll(
    ".about-image, " +
    ".about-content, " +
    ".skills > .section-title, " +
    ".skill-card, " +
    ".projects-heading, " +
    ".projects-description, " +
    ".projects-controls, " +
    ".contact-heading, " +
    ".form-group"
);


// Initialize Intersection Observer

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (
                    entry.isIntersecting &&
                    entry.intersectionRatio >= 0.2
                ) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.2
        }
    );


    // Start observing elements

    revealTargets.forEach((target) => {

        target.classList.add("reveal-on-scroll");

        revealObserver.observe(target);

    });

}




/* ========================================
   6. Hero Typing Effect
======================================== */

// Select typing target

const typingTarget = document.querySelector(".hero-eyebrow");


// Store original text

const typingText = typingTarget.textContent.trim();


// Typing settings

const TYPING_SPEED = 90;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// Start typing animation

if (!reducedMotion.matches && typingText.length > 0) {

    let typingIndex = 1;

    typingTarget.textContent = typingText.slice(0, typingIndex);

    const typingTimer = setInterval(() => {

        typingIndex++;

        typingTarget.textContent = typingText.slice(0, typingIndex);

        if (typingIndex >= typingText.length) {
            clearInterval(typingTimer);
        }

    }, TYPING_SPEED);

}




/* ========================================
   7. Contact Form Validation
======================================== */

// Display or clear field errors

const showFieldError = (field, message) => {

    const errorElement = document.querySelector(`#${field.id}-error`);

    errorElement.textContent = message;
    errorElement.hidden = message === "";

    if (message !== "") {
        field.setAttribute("aria-invalid", "true");
    } else {
        field.removeAttribute("aria-invalid");
    }

};


// Validate an individual field

const validateField = (field) => {

    const value = field.value.trim();

    let errorMessage = "";

    if (value === "") {

        if (field.id === "name") {
            errorMessage = "이름을 입력해 주세요.";
        } else if (field.id === "email") {
            errorMessage = "이메일을 입력해 주세요.";
        } else if (field.id === "message") {
            errorMessage = "메시지를 입력해 주세요.";
        }

    } else if (
        field.id === "email" &&
        field.validity.typeMismatch
    ) {

        errorMessage = "올바른 이메일 형식으로 입력해 주세요.";

    }

    showFieldError(field, errorMessage);

    return errorMessage === "";

};


// Validate fields while typing

contactFields.forEach((field) => {

    field.addEventListener("input", () => {

        validateField(field);

        formStatus.hidden = true;

    });

});


// Formspree configuration

const FORM_ENDPOINT = "https://formspree.io/f/mvkrdqbl";


// Display form status

const showFormStatus = (message, state) => {

    formStatus.textContent = message;

    formStatus.dataset.state = state;

    formStatus.hidden = false;

};


// Handle form submission

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (STATE.isSubmitting) {
        return;
    }

    let isFormValid = true;
    let firstInvalidField = null;

    formStatus.hidden = true;


    // Validate all fields

    contactFields.forEach((field) => {

        const isFieldValid = validateField(field);

        if (!isFieldValid) {

            isFormValid = false;

            if (firstInvalidField === null) {
                firstInvalidField = field;
            }

        }

    });


    // Stop submission if validation fails

    if (!isFormValid) {

        firstInvalidField.focus();

        return;

    }


    // Prepare form data

    const formData = new FormData(contactForm);


    // Set loading state

    STATE.isSubmitting = true;

    submitButton.disabled = true;

    contactFields.forEach((field) => {
        field.readOnly = true;
    });

    showFormStatus(
        "메시지를 전송하고 있습니다.",
        "loading"
    );


    // Send form data to Formspree

    try {

        const response = await fetch(FORM_ENDPOINT, {

            method: "POST",

            headers: {
                "Accept": "application/json"
            },

            body: formData

        });


        // Check the server response

        if (!response.ok) {

            throw new Error(
                `메시지 전송 실패: ${response.status}`
            );

        }


        // Submission successful

        showFormStatus(
            "메시지가 정상적으로 접수되었습니다.",
            "success"
        );

        contactForm.reset();

    } catch (error) {

        console.error(error);


        // Submission failed

        showFormStatus(
            "메시지 전송에 실패했습니다. 다시 시도해 주세요.",
            "error"
        );

    } finally {


        // Restore form controls

        STATE.isSubmitting = false;

        submitButton.disabled = false;

        contactFields.forEach((field) => {
            field.readOnly = false;
        });

    }

});


/* ========================================
   8. GitHub API Integration
======================================== */

// GitHub configuration

const GITHUB_USERNAME = "Dorga-17";

const GITHUB_API_URL =
    `https://api.github.com/users/${GITHUB_USERNAME}/repos`;

const GITHUB_PROFILE_URL =
    `https://github.com/${GITHUB_USERNAME}`;

const MOBILE_PROJECTS_PER_PAGE = 3;
const DESKTOP_PROJECTS_PER_PAGE = 6;

const tabletAndAbove = window.matchMedia(
    "(min-width: 768px)"
);

const getProjectsPerPage = () => {

    return tabletAndAbove.matches
        ? DESKTOP_PROJECTS_PER_PAGE
        : MOBILE_PROJECTS_PER_PAGE;

};


// Project state




// GitHub profile links

githubProfileLink.href = GITHUB_PROFILE_URL;
footerGithubLink.href = GITHUB_PROFILE_URL;


// Update project UI state

const setProjectsState = (state) => {

    STATE.projectsState = state;

    projectsLoading.hidden = state !== "loading";
    projectsError.hidden = state !== "error";
    projectsEmpty.hidden = state !== "empty";
    projectsGrid.hidden = state !== "success";

    projectCount.hidden =
        state !== "success" && state !== "empty";

    projectsPagination.hidden = true;

};




// Escape external text for safe HTML rendering

const escapeHTML = (value) => {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

};


// Determine repository category

const getProjectCategory = (repository) => {

    return repository.name.toLowerCase().includes("codyssey")
        ? "codyssey"
        : "personal";

};


// Create a project card

const createProjectCard = (repository) => {

    const {
        name,
        description,
        language
    } = repository;

    const category = getProjectCategory(repository);

    const categoryLabel =
        category === "codyssey" ? "Codyssey" : "Personal";

    const projectURL =
        `${GITHUB_PROFILE_URL}/${encodeURIComponent(name)}`;

    return `
        <article class="project-card"
         data-category="${category}"
         data-language="${escapeHTML(language || "")}">

            <a class="project-card-banner"
               href="${projectURL}"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="${escapeHTML(name)} 저장소 열기">

                <span aria-hidden="true">&lt;/&gt;</span>
                <span aria-hidden="true">↗</span>

            </a>

            <div class="project-card-body">

                <span class="project-category"
                      data-category="${category}">
                    ${categoryLabel}
                </span>

                <h3>${escapeHTML(name)}</h3>

                <p class="project-description">
                    ${escapeHTML(description || "등록된 설명이 없습니다.")}
                </p>

                <div class="project-language">

    <span class="language-dot"
          aria-hidden="true"></span>

    ${language
            ? `<button type="button"
                   class="language-button"
                   data-language="${escapeHTML(language)}"
                   aria-label="${escapeHTML(language)} 프로젝트 필터링">
                ${escapeHTML(language)}
           </button>`
            : "언어 미지정"
        }

</div>

            </div>

        </article>
    `;

};


// Create language filter options

const updateLanguageOptions = () => {

    const languages = STATE.repositories
        .map((repository) => repository.language)
        .filter((language) => Boolean(language));

    const uniqueLanguages = [...new Set(languages)].sort();

    languageFilter.innerHTML =
        '<option value="all">All languages</option>';

    uniqueLanguages.forEach((language) => {

        const option = document.createElement("option");

        option.value = language;
        option.textContent = language;

        languageFilter.appendChild(option);

    });

    STATE.selectedLanguage = "all";
    languageFilter.value = "all";

};


// Filter repositories

const getFilteredRepositories = () => {

    return STATE.repositories.filter((repository) => {

        const category = getProjectCategory(repository);

        const matchesCategory =
            STATE.selectedCategory === "all" ||
            category === STATE.selectedCategory;

        const matchesLanguage =
            STATE.selectedLanguage === "all" ||
            repository.language === STATE.selectedLanguage;

        return matchesCategory && matchesLanguage;

    });

};


// Update pagination

const updatePagination = (totalPages) => {

    projectsPagination.hidden = totalPages <= 1;

    currentPageDisplay.textContent = STATE.currentPage;

    prevPageButton.disabled = STATE.currentPage <= 1;

    nextPageButton.disabled = STATE.currentPage >= totalPages;

};


// Render project cards

const renderProjects = () => {

    const filteredRepositories = getFilteredRepositories();

    const total = filteredRepositories.length;

    const perPage = getProjectsPerPage();

    const totalPages = Math.ceil(total / perPage);

    projectCount.textContent =
        `${total} ${total === 1 ? "repository" : "repositories"}`;

    if (total === 0) {

        STATE.currentPage = 1;

        projectsGrid.innerHTML = "";

        setProjectsState("empty");

        return;

    }

    STATE.currentPage = Math.max(
        1,
        Math.min(STATE.currentPage, totalPages)
    );

    const start = (STATE.currentPage - 1) * perPage;
    const end = start + perPage;

    const visibleRepositories =
        filteredRepositories.slice(start, end);

    projectsGrid.innerHTML = visibleRepositories
        .map((repository) => createProjectCard(repository))
        .join("");

    setProjectsState("success");

    updatePagination(totalPages);

};


// Fetch repository data

const fetchRepositories = async () => {

    const allRepositories = [];

    let page = 1;

    while (true) {

        const response = await fetch(
            `${GITHUB_API_URL}?per_page=100&sort=updated&direction=desc&page=${page}`
        );

        if (!response.ok) {

            throw new Error(
                `GitHub API 요청 실패: ${response.status}`
            );

        }

        const data = await response.json();

        allRepositories.push(...data);

        if (data.length < 100) {

            break;

        }

        page++;

    }

    return allRepositories;

};




// Load projects and handle API states

const loadProjects = async () => {

    setProjectsState("loading");

    try {

        STATE.repositories = await fetchRepositories();

        STATE.currentPage = 1;

        updateLanguageOptions();

        renderProjects();

    } catch (error) {

        console.error(error);

        STATE.repositories = [];

        projectsGrid.innerHTML = "";

        setProjectsState("error");

    }

};


// Retry failed API requests

retryButton.addEventListener("click", () => {

    if (STATE.projectsState !== "loading") {

        loadProjects();

    }

});


/* ========================================
   9. Project Filters & Pagination
======================================== */

// Check whether filtering is available

const canFilterProjects = () => {

    return STATE.projectsState === "success" ||
           STATE.projectsState === "empty";

};


// Category filters

categoryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        if (!canFilterProjects()) {
            return;
        }

        STATE.selectedCategory = button.dataset.category;

        STATE.currentPage = 1;

        categoryButtons.forEach((item) => {

            const isSelected = item === button;

            item.classList.toggle("active", isSelected);

            item.setAttribute(
                "aria-pressed",
                String(isSelected)
            );

        });

        renderProjects();

    });

});


// Language dropdown

languageFilter.addEventListener("change", () => {

    if (!canFilterProjects()) {
        return;
    }

    STATE.selectedLanguage = languageFilter.value;

    STATE.currentPage = 1;

    renderProjects();

});


// Language buttons on project cards

projectsGrid.addEventListener("click", (event) => {

    const button = event.target.closest(".language-button");

    if (!button || !canFilterProjects()) {
        return;
    }

    STATE.selectedLanguage = button.dataset.language;

    languageFilter.value = STATE.selectedLanguage;

    STATE.currentPage = 1;

    renderProjects();

    languageFilter.focus({ preventScroll: true });

    document.querySelector(".projects-controls")
        .scrollIntoView({ block: "start" });

});


// Previous page

prevPageButton.addEventListener("click", () => {

    if (STATE.currentPage <= 1) {
        return;
    }

    STATE.currentPage--;

    renderProjects();

    projectCount.scrollIntoView({
        block: "start"
    });

});


// Next page

nextPageButton.addEventListener("click", () => {

    const totalPages = Math.ceil(
        getFilteredRepositories().length / getProjectsPerPage()
    );

    if (STATE.currentPage >= totalPages) {
        return;
    }

    STATE.currentPage++;

    renderProjects();

    projectCount.scrollIntoView({
        block: "start"
    });

});


// Update cards when screen size changes

tabletAndAbove.addEventListener("change", () => {

    if (canFilterProjects()) {

        STATE.currentPage = 1;

        renderProjects();

    }

});


// Initialize projects

loadProjects();