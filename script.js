/**
 * SkillSwap – Share What You Know, Learn What You Love
 * Beginner-friendly Vanilla JavaScript application with LocalStorage persistence.
 *
 * NOTE: This is a frontend-only demonstration project.
 * Account registration and login use browser LocalStorage for demo purposes only
 * and do not provide real backend security or encrypted password storage.
 */

const STORAGE_KEY = "skillswap_demo_state_v1";

/* ==========================================================================
   1. DEMONSTRATION SEED DATA
   ========================================================================== */

const SKILL_CATEGORIES = [
  { name: "Programming", icon: "code" },
  { name: "Web Development", icon: "globe" },
  { name: "Cybersecurity", icon: "shield" },
  { name: "Designing", icon: "layers" },
  { name: "Communication", icon: "mic" },
  { name: "Video Editing", icon: "film" },
  { name: "Data Science", icon: "bar-chart" },
  { name: "Other Skills", icon: "compass" },
];

function createDefaultState() {
  const demoStudents = [
    {
      id: "demo-diya",
      name: "Diya Patel",
      email: "diya.demo@college.edu",
      password: "demo123", // Demo only - never store real passwords in LocalStorage
      college: "National Institute of Engineering",
      department: "B.Tech CSE",
      year: "2nd Year",
      intro: "Second-year CS student who enjoys solving C pointer exercises and building clean HTML/CSS layouts. Looking to learn Java OOP.",
      skillsOffered: ["C Programming", "HTML & CSS"],
      skillsWanted: ["Java", "UI/UX Design"],
      avatar: "",
      isDemoSeed: true,
    },
    {
      id: "peer-aarav",
      name: "Aarav Sharma",
      email: "aarav.sharma@demo.edu",
      password: "",
      college: "State Institute of Technology",
      department: "B.Tech IT",
      year: "3rd Year",
      intro: "Java enthusiast and backend club coordinator. Happy to trade Java OOP mentorship for C Programming or Linux tips.",
      skillsOffered: ["Java", "Git & GitHub"],
      skillsWanted: ["C Programming", "Cybersecurity Basics"],
      avatar: "/src/assets/images/avatar_student_one_1795969635351.jpg",
      isDemoSeed: true,
    },
    {
      id: "peer-priya",
      name: "Priya Nair",
      email: "priya.nair@demo.edu",
      password: "",
      college: "City Engineering College",
      department: "B.Des / CSE",
      year: "2nd Year",
      intro: "Product design lead for campus hackathons. Love teaching Figma wireframing and learning responsive JavaScript.",
      skillsOffered: ["UI/UX Design", "Figma Wireframing"],
      skillsWanted: ["HTML & CSS", "JavaScript DOM"],
      avatar: "/src/assets/images/avatar_student_two_1795969636735.jpg",
      isDemoSeed: true,
    },
    {
      id: "peer-rohan",
      name: "Rohan Verma",
      email: "rohan.verma@demo.edu",
      password: "",
      college: "Metro Technical University",
      department: "B.Tech Cybersecurity",
      year: "3rd Year",
      intro: "CTF player focused on network fundamentals and Linux shell scripting. Want to improve my presentation skills.",
      skillsOffered: ["Cybersecurity Basics", "Linux & Networking"],
      skillsWanted: ["Public Speaking", "Video Editing"],
      avatar: "/src/assets/images/avatar_student_three_1795969637179.jpg",
      isDemoSeed: true,
    },
    {
      id: "peer-ananya",
      name: "Ananya Iyer",
      email: "ananya.iyer@demo.edu",
      password: "",
      college: "National Institute of Engineering",
      department: "B.Tech AI & Data Science",
      year: "3rd Year",
      intro: "Working on Python data cleaning and visualization projects. Looking to swap Python basics for web development.",
      skillsOffered: ["Python & Pandas", "Data Visualization"],
      skillsWanted: ["HTML & CSS", "Java"],
      avatar: "",
      isDemoSeed: true,
    },
    {
      id: "peer-kabir",
      name: "Kabir Mehta",
      email: "kabir.mehta@demo.edu",
      password: "",
      college: "City Engineering College",
      department: "B.Tech ECE",
      year: "2nd Year",
      intro: "Campus media club editor and debate speaker. Keen to learn C Programming for microcontroller labs.",
      skillsOffered: ["Video Editing", "Public Speaking"],
      skillsWanted: ["C Programming", "Python & Pandas"],
      avatar: "",
      isDemoSeed: true,
    },
  ];

  const demoSkills = [
    {
      id: "skill-1",
      studentId: "peer-aarav",
      studentName: "Aarav Sharma",
      skillName: "Java",
      category: "Programming",
      level: "Intermediate",
      learningMode: "Online",
      description: "Object-oriented programming, classes, inheritance, collections, and console mini-projects for semester exams.",
      createdAt: "2026-11-20T10:00:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "skill-2",
      studentId: "peer-priya",
      studentName: "Priya Nair",
      skillName: "UI/UX Design",
      category: "Designing",
      level: "Intermediate",
      learningMode: "Online",
      description: "Practical Figma wireframing, spacing systems, mobile-first layouts, and clean user flows for student apps.",
      createdAt: "2026-11-21T11:30:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "skill-3",
      studentId: "demo-diya",
      studentName: "Diya Patel",
      skillName: "C Programming",
      category: "Programming",
      level: "Intermediate",
      learningMode: "In-person",
      description: "Arrays, pointers, structures, file handling, and step-by-step debugging for first and second year labs.",
      createdAt: "2026-11-22T09:15:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "skill-4",
      studentId: "peer-rohan",
      studentName: "Rohan Verma",
      skillName: "Cybersecurity Basics",
      category: "Cybersecurity",
      level: "Beginner",
      learningMode: "Online",
      description: "Introduction to Linux terminal, TCP/IP ports, password hygiene, and common web security concepts.",
      createdAt: "2026-11-23T14:20:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "skill-5",
      studentId: "peer-ananya",
      studentName: "Ananya Iyer",
      skillName: "Python & Pandas",
      category: "Data Science",
      level: "Intermediate",
      learningMode: "Online",
      description: "CSV data cleaning, filtering DataFrames, and creating clear charts for college mini-projects.",
      createdAt: "2026-11-24T16:40:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "skill-6",
      studentId: "peer-kabir",
      studentName: "Kabir Mehta",
      skillName: "Video Editing",
      category: "Video Editing",
      level: "Intermediate",
      learningMode: "In-person",
      description: "Timeline pacing, audio cleanup, transitions, and exporting crisp college event reels.",
      createdAt: "2026-11-25T13:10:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "skill-7",
      studentId: "peer-kabir",
      studentName: "Kabir Mehta",
      skillName: "Public Speaking",
      category: "Communication",
      level: "Advanced",
      learningMode: "In-person",
      description: "Structuring hackathon pitches, reducing stage nervousness, and delivering confident seminar presentations.",
      createdAt: "2026-11-26T15:00:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "skill-8",
      studentId: "demo-diya",
      studentName: "Diya Patel",
      skillName: "HTML & CSS",
      category: "Web Development",
      level: "Beginner",
      learningMode: "Online",
      description: "Semantic HTML5 tags, CSS Flexbox, Grid layouts, and building mobile-friendly personal portfolios.",
      createdAt: "2026-11-27T12:00:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "skill-9",
      studentId: "peer-aarav",
      studentName: "Aarav Sharma",
      skillName: "Git & GitHub",
      category: "Other Skills",
      level: "Beginner",
      learningMode: "Online",
      description: "Repositories, commits, branches, pull requests, and publishing your first college project on GitHub.",
      createdAt: "2026-11-28T09:45:00.000Z",
      isDemoSeed: true,
    },
  ];

  // Pre-populated demo exchange requests so the Request Manager works immediately
  const demoRequests = [
    {
      id: "req-demo-1",
      fromStudentId: "peer-aarav",
      fromStudentName: "Aarav Sharma",
      toStudentId: "demo-diya",
      toStudentName: "Diya Patel",
      offeredSkill: "Java",
      requestedSkill: "C Programming",
      status: "pending",
      createdAt: "2026-11-28T17:00:00.000Z",
    },
    {
      id: "req-demo-2",
      fromStudentId: "demo-diya",
      fromStudentName: "Diya Patel",
      toStudentId: "peer-priya",
      toStudentName: "Priya Nair",
      offeredSkill: "HTML & CSS",
      requestedSkill: "UI/UX Design",
      status: "accepted",
      createdAt: "2026-11-26T14:00:00.000Z",
    },
  ];

  return {
    students: demoStudents,
    currentUserId: null, // Visitor starts logged out and can sign in or register
    skills: demoSkills,
    requests: demoRequests,
  };
}

/* ==========================================================================
   2. LOCALSTORAGE STATE HELPERS
   ========================================================================== */

let appState = loadState();
let currentPage = "home";
let currentDashTab = "overview";
let editingSkillRow = { type: null, index: -1 };

/**
 * Loads application data from LocalStorage, or initializes default demo data.
 */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createDefaultState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.students) || !Array.isArray(parsed.skills) || !Array.isArray(parsed.requests)) {
      const fallback = createDefaultState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }
    return parsed;
  } catch (error) {
    console.warn("Could not read LocalStorage, using fresh demonstration data.", error);
    return createDefaultState();
  }
}

/**
 * Saves the current application state to browser LocalStorage.
 */
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (error) {
    console.warn("Failed to save state to LocalStorage.", error);
  }
}

/**
 * Returns the currently signed-in student object, or null if signed out.
 */
function getCurrentUser() {
  if (!appState.currentUserId) return null;
  return appState.students.find((s) => s.id === appState.currentUserId) || null;
}

/**
 * Safely escapes HTML characters to prevent unintended markup injection.
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Builds two-letter initials from a student's name.
 */
function getInitials(name) {
  const parts = String(name || "ST").trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Displays a short, non-blocking toast message.
 */
function showToast(message, type = "default") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type === "success" ? "toast-success" : type === "error" ? "toast-error" : ""}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3400);
}

/* ==========================================================================
   3. SKILL MATCHING ALGORITHM (PURE JAVASCRIPT, NO AI/APIS)
   ========================================================================== */

/**
 * Normalizes a skill string for flexible comparison (e.g., "C Programming" vs "c programming").
 */
function normalizeSkill(skill) {
  return String(skill || "")
    .trim()
    .toLowerCase();
}

/**
 * Checks whether two skill lists share at least one matching skill.
 * Returns the first matched skill name or null.
 */
function findSkillOverlap(listA, listB) {
  for (const itemA of listA) {
    const normA = normalizeSkill(itemA);
    if (!normA) continue;
    for (const itemB of listB) {
      const normB = normalizeSkill(itemB);
      if (!normB) continue;
      if (normA === normB || normA.includes(normB) || normB.includes(normA)) {
        return itemA;
      }
    }
  }
  return null;
}

/**
 * Computes skill matches for a given student against all other students.
 * - Mutual Match (100%): Peer teaches what user wants AND user teaches what peer wants.
 * - Partial Match (65%): One-way skill overlap.
 */
function computeStudentMatches(currentUser) {
  if (!currentUser) return [];

  const matches = [];
  for (const peer of appState.students) {
    if (peer.id === currentUser.id) continue;

    const peerCanTeachUser = findSkillOverlap(peer.skillsOffered, currentUser.skillsWanted);
    const userCanTeachPeer = findSkillOverlap(currentUser.skillsOffered, peer.skillsWanted);

    if (peerCanTeachUser && userCanTeachPeer) {
      matches.push({
        peer,
        teachSkill: peerCanTeachUser,
        wantSkill: userCanTeachPeer,
        matchType: "mutual",
        matchPercent: 100,
        statusLabel: "Mutual Match · 100%",
      });
    } else if (peerCanTeachUser) {
      matches.push({
        peer,
        teachSkill: peerCanTeachUser,
        wantSkill: peer.skillsWanted[0] || "Open to suggestions",
        matchType: "partial",
        matchPercent: 65,
        statusLabel: "Can Teach You · 65%",
      });
    } else if (userCanTeachPeer) {
      matches.push({
        peer,
        teachSkill: peer.skillsOffered[0] || "Peer Skill",
        wantSkill: userCanTeachPeer,
        matchType: "partial",
        matchPercent: 65,
        statusLabel: "Wants Your Skill · 65%",
      });
    }
  }

  // Sort mutual 100% matches first
  matches.sort((a, b) => b.matchPercent - a.matchPercent);
  return matches;
}

/* ==========================================================================
   4. NAVIGATION & VIEW ROUTER
   ========================================================================== */

function navigateTo(pageName) {
  const validPages = ["home", "explore", "offer", "dashboard", "about"];
  if (!validPages.includes(pageName)) pageName = "home";

  currentPage = pageName;

  // Toggle page sections
  document.querySelectorAll(".page-view").forEach((section) => {
    const isMatch = section.id === `view-${pageName}`;
    section.hidden = !isMatch;
    section.classList.toggle("active", isMatch);
  });

  // Update desktop & mobile nav active states
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-nav") === pageName);
  });

  // Close mobile drawer if open
  closeMobileDrawer();

  // Render fresh data for the target view
  renderAllViews();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchDashboardTab(tabName) {
  currentDashTab = tabName;

  document.querySelectorAll("[data-dashtab]").forEach((btn) => {
    const isActive = btn.getAttribute("data-dashtab") === tabName;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  document.querySelectorAll(".dashtab-panel").forEach((panel) => {
    const isActive = panel.id === `dashtab-${tabName}`;
    panel.hidden = !isActive;
    panel.classList.toggle("active", isActive);
  });

  renderDashboard();
}

function closeMobileDrawer() {
  const drawer = document.getElementById("mobile-drawer");
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  if (drawer && toggleBtn) {
    drawer.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
  }
}

/* ==========================================================================
   5. AUTHENTICATION MODAL (LOGIN / REGISTER DEMO)
   ========================================================================== */

function openAuthModal(defaultTab = "login") {
  const modal = document.getElementById("auth-modal");
  if (!modal) return;
  modal.hidden = false;
  switchAuthTab(defaultTab);
}

function closeAuthModal() {
  const modal = document.getElementById("auth-modal");
  if (!modal) return;
  modal.hidden = true;
  clearAuthErrors();
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById("login-form");
  const regForm = document.getElementById("register-form");
  const loginTabBtn = document.getElementById("tab-login-btn");
  const regTabBtn = document.getElementById("tab-register-btn");

  const isLogin = tab === "login";
  loginForm.hidden = !isLogin;
  regForm.hidden = isLogin;

  loginTabBtn.classList.toggle("active", isLogin);
  loginTabBtn.setAttribute("aria-selected", isLogin ? "true" : "false");
  regTabBtn.classList.toggle("active", !isLogin);
  regTabBtn.setAttribute("aria-selected", !isLogin ? "true" : "false");

  clearAuthErrors();
}

function clearAuthErrors() {
  [
    "err-login-email",
    "err-login-password",
    "err-login-general",
    "err-reg-name",
    "err-reg-email",
    "err-reg-dept",
    "err-reg-year",
    "err-reg-password",
    "err-reg-general",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  });
}

function signInAsDemoStudent() {
  appState.currentUserId = "demo-diya";
  saveState();
  closeAuthModal();
  updateHeaderAuthButton();
  renderAllViews();
  showToast("Signed in as Demo Student (Diya Patel).", "success");
}

function handleLoginSubmit(event) {
  event.preventDefault();
  clearAuthErrors();

  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  let hasError = false;
  if (!email || !email.includes("@")) {
    document.getElementById("err-login-email").textContent = "Please enter a valid email address.";
    hasError = true;
  }
  if (!password) {
    document.getElementById("err-login-password").textContent = "Please enter your demonstration password.";
    hasError = true;
  }
  if (hasError) return;

  const account = appState.students.find(
    (s) => s.email.toLowerCase() === email && s.password && s.password === password
  );

  if (!account) {
    document.getElementById("err-login-general").textContent =
      "No matching demonstration account found. Check your credentials or register a new account.";
    return;
  }

  appState.currentUserId = account.id;
  saveState();
  closeAuthModal();
  document.getElementById("login-form").reset();
  updateHeaderAuthButton();
  renderAllViews();
  showToast(`Welcome back, ${account.name}!`, "success");
}

function handleRegisterSubmit(event) {
  event.preventDefault();
  clearAuthErrors();

  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const dept = document.getElementById("reg-dept").value.trim();
  const year = document.getElementById("reg-year").value;
  const password = document.getElementById("reg-password").value;

  let hasError = false;
  if (name.length < 2) {
    document.getElementById("err-reg-name").textContent = "Please enter your full name.";
    hasError = true;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("err-reg-email").textContent = "Please enter a valid college email.";
    hasError = true;
  }
  if (!dept) {
    document.getElementById("err-reg-dept").textContent = "Please enter your department.";
    hasError = true;
  }
  if (!year) {
    document.getElementById("err-reg-year").textContent = "Please select your year of study.";
    hasError = true;
  }
  if (password.length < 4) {
    document.getElementById("err-reg-password").textContent = "Password must be at least 4 characters.";
    hasError = true;
  }

  if (hasError) return;

  const duplicate = appState.students.find((s) => s.email.toLowerCase() === email);
  if (duplicate) {
    document.getElementById("err-reg-general").textContent =
      "An account with this email already exists in LocalStorage. Please log in instead.";
    return;
  }

  const newId = `student-${Date.now()}`;
  const newStudent = {
    id: newId,
    name,
    email,
    password, // Frontend demo only
    college: "Campus Engineering College",
    department: dept,
    year,
    intro: `${year} ${dept} student ready to share knowledge and collaborate with peers.`,
    skillsOffered: [],
    skillsWanted: [],
    avatar: "",
    isDemoSeed: false,
  };

  appState.students.push(newStudent);

  // Give newly registered demo students 1 sample incoming request so Accept/Reject can be tested right away
  appState.requests.push({
    id: `req-welcome-${Date.now()}`,
    fromStudentId: "peer-aarav",
    fromStudentName: "Aarav Sharma",
    toStudentId: newId,
    toStudentName: name,
    offeredSkill: "Java",
    requestedSkill: "Your Peer Skill",
    status: "pending",
    createdAt: new Date().toISOString(),
  });

  appState.currentUserId = newId;
  saveState();
  closeAuthModal();
  document.getElementById("register-form").reset();
  updateHeaderAuthButton();
  navigateTo("dashboard");
  switchDashboardTab("profile");
  showToast(`Account created for ${name}! Add your skills in Profile.`, "success");
}

function handleLogout() {
  appState.currentUserId = null;
  saveState();
  updateHeaderAuthButton();
  renderAllViews();
  showToast("You have logged out.");
}

function updateHeaderAuthButton() {
  const user = getCurrentUser();
  const desktopBtn = document.getElementById("header-auth-btn");
  const mobileBtn = document.getElementById("mobile-auth-btn");

  if (user) {
    desktopBtn.textContent = user.name.split(" ")[0];
    mobileBtn.textContent = `Dashboard (${user.name.split(" ")[0]})`;
  } else {
    desktopBtn.textContent = "Sign In";
    mobileBtn.textContent = "Sign In / Register";
  }
}

/* ==========================================================================
   6. EXCHANGE REQUEST ACTIONS (PREVENT DUPLICATES)
   ========================================================================== */

/**
 * Checks if an active (pending or accepted) exchange request already exists
 * between the current user and the target student for a given skill.
 */
function findExistingRequest(fromId, toId, requestedSkill) {
  return appState.requests.find(
    (req) =>
      req.fromStudentId === fromId &&
      req.toStudentId === toId &&
      normalizeSkill(req.requestedSkill) === normalizeSkill(requestedSkill) &&
      (req.status === "pending" || req.status === "accepted")
  );
}

/**
 * Sends a skill exchange request from the logged-in student to another student.
 */
function sendExchangeRequest(toStudentId, requestedSkill, proposedOfferedSkill = "") {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    showToast("Please sign in or register first to send exchange requests.", "error");
    openAuthModal("register");
    return;
  }

  if (toStudentId === currentUser.id) {
    showToast("You cannot send an exchange request to yourself.", "error");
    return;
  }

  const existing = findExistingRequest(currentUser.id, toStudentId, requestedSkill);
  if (existing) {
    showToast(`You already have a ${existing.status} request for ${requestedSkill}.`, "error");
    return;
  }

  const targetStudent = appState.students.find((s) => s.id === toStudentId);
  if (!targetStudent) return;

  const offeredSkill =
    proposedOfferedSkill ||
    currentUser.skillsOffered[0] ||
    "Peer Collaboration";

  appState.requests.unshift({
    id: `req-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    fromStudentId: currentUser.id,
    fromStudentName: currentUser.name,
    toStudentId: targetStudent.id,
    toStudentName: targetStudent.name,
    offeredSkill,
    requestedSkill,
    status: "pending",
    createdAt: new Date().toISOString(),
  });

  saveState();
  renderAllViews();
  showToast(`Exchange request sent to ${targetStudent.name} for ${requestedSkill}!`, "success");
}

function updateRequestStatus(requestId, newStatus) {
  const req = appState.requests.find((r) => r.id === requestId);
  if (!req) return;

  req.status = newStatus;
  saveState();
  renderAllViews();

  const messages = {
    accepted: "Exchange request accepted! Added to Accepted Exchanges.",
    rejected: "Exchange request declined.",
    cancelled: "Pending request cancelled.",
  };
  showToast(messages[newStatus] || "Request updated.", newStatus === "accepted" ? "success" : "default");
}

/* ==========================================================================
   7. RENDERING FUNCTIONS
   ========================================================================== */

function renderAllViews() {
  renderHome();
  renderExploreSkills();
  renderOfferNotice();
  renderDashboard();
}

function getCategorySvg(iconName) {
  const icons = {
    code: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
    globe: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
    mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line>',
    film: '<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line>',
    "bar-chart": '<line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line>',
    compass: '<circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>',
  };
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[iconName] || icons.code}</svg>`;
}

function renderHome() {
  // Update live demo stats
  document.getElementById("home-stat-students").textContent = String(appState.students.length);
  document.getElementById("home-stat-skills").textContent = String(appState.skills.length);
  document.getElementById("home-stat-categories").textContent = String(SKILL_CATEGORIES.length);
  const demoUser = appState.students.find((s) => s.id === "demo-diya");
  const sampleMatches = computeStudentMatches(getCurrentUser() || demoUser);
  document.getElementById("home-stat-exchanges").textContent = String(sampleMatches.length);

  // Render Popular Categories
  const catGrid = document.getElementById("home-categories-grid");
  if (catGrid) {
    catGrid.innerHTML = SKILL_CATEGORIES.map((cat) => {
      const count = appState.skills.filter((s) => s.category === cat.name).length;
      return `
        <button type="button" class="card category-card" data-category-jump="${escapeHtml(cat.name)}">
          <div class="category-icon-box">${getCategorySvg(cat.icon)}</div>
          <span class="category-card-title">${escapeHtml(cat.name)}</span>
          <span class="category-card-meta tabular-nums">${count} ${count === 1 ? "skill listed" : "skills listed"}</span>
        </button>
      `;
    }).join("");
  }

  // Render 3 Featured Student Profiles (with portrait assets + initials fallback)
  const featuredGrid = document.getElementById("home-featured-students");
  if (featuredGrid) {
    const featuredIds = ["peer-aarav", "peer-priya", "peer-rohan"];
    const featured = featuredIds
      .map((id) => appState.students.find((s) => s.id === id))
      .filter(Boolean);

    featuredGrid.innerHTML = featured
      .map((student) => {
        const avatarHtml = student.avatar
          ? `<img src="${escapeHtml(student.avatar)}" alt="${escapeHtml(student.name)}" referrerpolicy="no-referrer" data-fallback-initials="${escapeHtml(getInitials(student.name))}" />`
          : `<span>${escapeHtml(getInitials(student.name))}</span>`;

        return `
          <article class="card student-feature-card">
            <div class="student-card-head">
              <div class="avatar-img-wrap">${avatarHtml}</div>
              <div>
                <h3 class="student-name">${escapeHtml(student.name)}</h3>
                <p class="student-meta">${escapeHtml(student.department)} · ${escapeHtml(student.year)}</p>
              </div>
            </div>
            <p class="card-text">${escapeHtml(student.intro)}</p>
            <div class="swap-summary">
              <div class="swap-line">
                <strong>Teaches:</strong>
                <span>${escapeHtml(student.skillsOffered.join(", "))}</span>
              </div>
              <div class="swap-line">
                <strong>Wants to learn:</strong>
                <span>${escapeHtml(student.skillsWanted.join(", "))}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    attachAvatarFallbacks(featuredGrid);
  }
}

function attachAvatarFallbacks(container) {
  container.querySelectorAll("img[data-fallback-initials]").forEach((img) => {
    img.addEventListener("error", () => {
      const initials = img.getAttribute("data-fallback-initials") || "ST";
      const parent = img.parentElement;
      if (parent) {
        parent.innerHTML = `<span>${escapeHtml(initials)}</span>`;
      }
    });
  });
}

function renderExploreSkills() {
  const grid = document.getElementById("explore-skills-grid");
  const emptyState = document.getElementById("explore-empty-state");
  const countLabel = document.getElementById("explore-results-count");
  if (!grid || !emptyState || !countLabel) return;

  const query = document.getElementById("explore-search").value.trim().toLowerCase();
  const categoryFilter = document.getElementById("filter-category").value;
  const levelFilter = document.getElementById("filter-level").value;
  const modeFilter = document.getElementById("filter-mode").value;

  const filtered = appState.skills.filter((skill) => {
    const matchesSearch =
      !query ||
      skill.skillName.toLowerCase().includes(query) ||
      skill.studentName.toLowerCase().includes(query) ||
      skill.description.toLowerCase().includes(query);
    const matchesCategory = categoryFilter === "all" || skill.category === categoryFilter;
    const matchesLevel = levelFilter === "all" || skill.level === levelFilter;
    const matchesMode = modeFilter === "all" || skill.learningMode === modeFilter;

    return matchesSearch && matchesCategory && matchesLevel && matchesMode;
  });

  countLabel.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "skill" : "skills"}`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  const currentUser = getCurrentUser();

  grid.innerHTML = filtered
    .map((skill) => {
      const isOwnSkill = currentUser && skill.studentId === currentUser.id;
      const existingReq = currentUser
        ? findExistingRequest(currentUser.id, skill.studentId, skill.skillName)
        : null;

      let actionBtnHtml = "";
      if (isOwnSkill) {
        actionBtnHtml = `<button type="button" class="btn btn-outline btn-sm btn-full" disabled>Your Skill Listing</button>`;
      } else if (existingReq) {
        const label = existingReq.status === "accepted" ? "Exchange Accepted" : "Request Pending";
        actionBtnHtml = `<button type="button" class="btn btn-outline btn-sm btn-full" disabled>${label}</button>`;
      } else {
        actionBtnHtml = `
          <button
            type="button"
            class="btn btn-primary btn-sm btn-full"
            data-request-student="${escapeHtml(skill.studentId)}"
            data-request-skill="${escapeHtml(skill.skillName)}"
          >
            Request Exchange
          </button>
        `;
      }

      const demoTag = skill.isDemoSeed ? " · Demo Profile" : "";

      return `
        <article class="card skill-card">
          <div>
            <p class="skill-kicker">${escapeHtml(skill.category)} · ${escapeHtml(skill.level)} · ${escapeHtml(skill.learningMode)}</p>
            <h2 class="skill-card-title">${escapeHtml(skill.skillName)}</h2>
            <p class="skill-card-desc">${escapeHtml(skill.description)}</p>
          </div>
          <div class="skill-card-footer">
            <div class="skill-author-row">
              <span class="skill-author-name">${escapeHtml(skill.studentName)}</span>
              <span>${escapeHtml(skill.learningMode)}${demoTag}</span>
            </div>
            ${actionBtnHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderOfferNotice() {
  const notice = document.getElementById("offer-auth-notice");
  if (!notice) return;
  notice.hidden = Boolean(getCurrentUser());
}

function renderDashboard() {
  const user = getCurrentUser();
  const guestBanner = document.getElementById("dashboard-guest-banner");
  const authDash = document.getElementById("dashboard-authenticated");

  if (!user) {
    guestBanner.hidden = false;
    authDash.hidden = true;
    return;
  }

  guestBanner.hidden = true;
  authDash.hidden = false;

  // Header Welcome
  document.getElementById("dash-student-meta").textContent = `${user.college} · ${user.department} · ${user.year}`;
  document.getElementById("dashboard-heading").textContent = `Welcome back, ${user.name}`;

  // Request Counts
  const receivedReqs = appState.requests.filter((r) => r.toStudentId === user.id);
  const sentReqs = appState.requests.filter((r) => r.fromStudentId === user.id);
  const acceptedReqs = appState.requests.filter(
    (r) => r.status === "accepted" && (r.toStudentId === user.id || r.fromStudentId === user.id)
  );

  // KPI Values
  document.getElementById("kpi-offered").textContent = String(user.skillsOffered.length);
  document.getElementById("kpi-wanted").textContent = String(user.skillsWanted.length);
  document.getElementById("kpi-received").textContent = String(receivedReqs.length);
  document.getElementById("kpi-sent").textContent = String(sentReqs.length);
  document.getElementById("kpi-accepted").textContent = String(acceptedReqs.length);

  // Progress Bars
  let profileScore = 25; // Base registered profile
  if (user.intro && user.intro.trim().length > 10) profileScore += 25;
  if (user.skillsOffered.length > 0) profileScore += 25;
  if (user.skillsWanted.length > 0) profileScore += 25;

  document.getElementById("progress-profile-pct").textContent = `${profileScore}%`;
  document.getElementById("progress-profile-bar").style.width = `${profileScore}%`;
  document.getElementById("progress-profile-hint").textContent =
    profileScore === 100
      ? "Your profile is complete and actively matched with peers."
      : "Complete your intro, offered skills, and wanted skills for 100% readiness.";

  const totalActions = sentReqs.length + acceptedReqs.length;
  const exchangePct = Math.min(100, Math.round((totalActions / 3) * 100));
  document.getElementById("progress-exchange-pct").textContent = `${exchangePct}%`;
  document.getElementById("progress-exchange-bar").style.width = `${exchangePct}%`;

  // Overview: Recommended Matches
  const matches = computeStudentMatches(user);
  const overviewMatchesEl = document.getElementById("overview-matches-list");
  if (matches.length === 0) {
    overviewMatchesEl.innerHTML = `
      <p class="card-text">
        No matches yet. Add skills you can teach and want to learn in <strong>My Profile</strong> to discover compatible peers.
      </p>
    `;
  } else {
    overviewMatchesEl.innerHTML = matches
      .slice(0, 3)
      .map((m) => {
        const existing = findExistingRequest(user.id, m.peer.id, m.teachSkill);
        const btnHtml = existing
          ? `<span class="status-label status-${existing.status}">${existing.status === "accepted" ? "Accepted" : "Pending"}</span>`
          : `<button type="button" class="btn btn-primary btn-sm" data-request-student="${escapeHtml(m.peer.id)}" data-request-skill="${escapeHtml(m.teachSkill)}" data-proposed-skill="${escapeHtml(m.wantSkill)}">Request</button>`;

        return `
          <div class="list-item-row">
            <div>
              <div class="list-item-title">${escapeHtml(m.peer.name)} · ${escapeHtml(m.statusLabel)}</div>
              <div class="list-item-meta">Teaches: ${escapeHtml(m.teachSkill)} · Wants: ${escapeHtml(m.wantSkill)}</div>
            </div>
            ${btnHtml}
          </div>
        `;
      })
      .join("");
  }

  // Overview: Recently Added Skills
  const recentSkillsEl = document.getElementById("overview-recent-skills");
  const recentSkills = appState.skills.slice(0, 4);
  recentSkillsEl.innerHTML = recentSkills
    .map(
      (s) => `
      <div class="list-item-row">
        <div>
          <div class="list-item-title">${escapeHtml(s.skillName)}</div>
          <div class="list-item-meta">${escapeHtml(s.studentName)} · ${escapeHtml(s.category)} · ${escapeHtml(s.learningMode)}</div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-nav-trigger="explore">View</button>
      </div>
    `
    )
    .join("");

  // Render Matches Tab, Requests Tab, Profile Tab
  renderMatchesTab(user, matches);
  renderRequestsTab(user, receivedReqs, sentReqs, acceptedReqs);
  renderProfileTab(user);
}

function renderMatchesTab(user, matches) {
  const container = document.getElementById("matches-list-container");
  if (!container) return;

  if (matches.length === 0) {
    container.innerHTML = `
      <div class="card empty-state">
        <h3>No skill matches found yet</h3>
        <p>Add at least one skill you can teach and one skill you want to learn (for example: teach C Programming, learn Java).</p>
        <button type="button" class="btn btn-primary" data-switch-dashtab="profile">Go to My Profile</button>
      </div>
    `;
    return;
  }

  container.innerHTML = matches
    .map((m) => {
      const existing = findExistingRequest(user.id, m.peer.id, m.teachSkill);
      const statusClass = m.matchType === "mutual" ? "match-status-mutual" : "match-status-partial";

      let btnHtml = "";
      if (existing) {
        btnHtml = `<button type="button" class="btn btn-outline btn-sm btn-full" disabled>${existing.status === "accepted" ? "Exchange Accepted" : "Request Pending"}</button>`;
      } else {
        btnHtml = `
          <button
            type="button"
            class="btn btn-primary btn-sm btn-full"
            data-request-student="${escapeHtml(m.peer.id)}"
            data-request-skill="${escapeHtml(m.teachSkill)}"
            data-proposed-skill="${escapeHtml(m.wantSkill)}"
          >
            Send Exchange Request
          </button>
        `;
      }

      return `
        <article class="card match-card">
          <div>
            <p class="match-status-text ${statusClass}">${escapeHtml(m.statusLabel)}</p>
            <h3 class="card-title">${escapeHtml(m.peer.name)}</h3>
            <p class="student-meta">${escapeHtml(m.peer.department)} · ${escapeHtml(m.peer.year)}</p>
            <div class="swap-summary" style="margin-top: 12px;">
              <div class="swap-line">
                <strong>Skill they can teach:</strong>
                <span>${escapeHtml(m.teachSkill)}</span>
              </div>
              <div class="swap-line">
                <strong>Skill they want to learn:</strong>
                <span>${escapeHtml(m.wantSkill)}</span>
              </div>
            </div>
          </div>
          ${btnHtml}
        </article>
      `;
    })
    .join("");
}

function renderRequestsTab(user, receivedReqs, sentReqs, acceptedReqs) {
  document.getElementById("received-count-label").textContent = String(receivedReqs.length);
  document.getElementById("sent-count-label").textContent = String(sentReqs.length);
  document.getElementById("accepted-count-label").textContent = String(acceptedReqs.length);

  // Received Requests
  const receivedEl = document.getElementById("received-requests-list");
  if (receivedReqs.length === 0) {
    receivedEl.innerHTML = `<p class="card-text">No received exchange requests yet.</p>`;
  } else {
    receivedEl.innerHTML = receivedReqs
      .map((req) => {
        const actions =
          req.status === "pending"
            ? `
              <div class="request-actions">
                <button type="button" class="btn btn-primary btn-sm" data-req-action="accepted" data-req-id="${escapeHtml(req.id)}">Accept</button>
                <button type="button" class="btn btn-danger-outline btn-sm" data-req-action="rejected" data-req-id="${escapeHtml(req.id)}">Reject</button>
              </div>
            `
            : "";

        return `
          <div class="request-item">
            <div class="request-top">
              <div>
                <div class="list-item-title">${escapeHtml(req.fromStudentName)}</div>
                <div class="list-item-meta">Offers: ${escapeHtml(req.offeredSkill)} · Wants: ${escapeHtml(req.requestedSkill)}</div>
              </div>
              <span class="status-label status-${escapeHtml(req.status)}">${escapeHtml(capitalize(req.status))}</span>
            </div>
            ${actions}
          </div>
        `;
      })
      .join("");
  }

  // Sent Requests
  const sentEl = document.getElementById("sent-requests-list");
  if (sentReqs.length === 0) {
    sentEl.innerHTML = `<p class="card-text">You have not sent any requests yet. Explore skills to request a swap!</p>`;
  } else {
    sentEl.innerHTML = sentReqs
      .map((req) => {
        const actions =
          req.status === "pending"
            ? `
              <div class="request-actions">
                <button type="button" class="btn btn-danger-outline btn-sm" data-req-action="cancelled" data-req-id="${escapeHtml(req.id)}">Cancel Request</button>
              </div>
            `
            : "";

        return `
          <div class="request-item">
            <div class="request-top">
              <div>
                <div class="list-item-title">To: ${escapeHtml(req.toStudentName)}</div>
                <div class="list-item-meta">Requested: ${escapeHtml(req.requestedSkill)} · Your Offer: ${escapeHtml(req.offeredSkill)}</div>
              </div>
              <span class="status-label status-${escapeHtml(req.status)}">${escapeHtml(capitalize(req.status))}</span>
            </div>
            ${actions}
          </div>
        `;
      })
      .join("");
  }

  // Accepted Exchanges
  const acceptedEl = document.getElementById("accepted-exchanges-list");
  if (acceptedReqs.length === 0) {
    acceptedEl.innerHTML = `<p class="card-text">Accepted exchanges will appear here once you or a peer accept a request.</p>`;
  } else {
    acceptedEl.innerHTML = acceptedReqs
      .map((req) => {
        const partnerName = req.fromStudentId === user.id ? req.toStudentName : req.fromStudentName;
        return `
          <div class="request-item">
            <div class="request-top">
              <div>
                <div class="list-item-title">Swap with ${escapeHtml(partnerName)}</div>
                <div class="list-item-meta">${escapeHtml(req.offeredSkill)} ↔ ${escapeHtml(req.requestedSkill)}</div>
              </div>
              <span class="status-label status-accepted">Accepted</span>
            </div>
          </div>
        `;
      })
      .join("");
  }
}

function renderProfileTab(user) {
  document.getElementById("profile-avatar-initials").textContent = getInitials(user.name);
  document.getElementById("profile-display-name").textContent = user.name;
  document.getElementById("profile-display-meta").textContent = `${user.college} · ${user.department} · ${user.year}`;
  document.getElementById("profile-display-intro").textContent =
    user.intro || "No introduction added yet. Click Edit Profile to tell peers about your learning goals.";

  renderManagedSkillList("offered", user.skillsOffered, "profile-offered-list");
  renderManagedSkillList("wanted", user.skillsWanted, "profile-wanted-list");
}

function renderManagedSkillList(type, items, elementId) {
  const listEl = document.getElementById(elementId);
  if (!listEl) return;

  if (items.length === 0) {
    listEl.innerHTML = `<li class="card-text">No skills added yet.</li>`;
    return;
  }

  listEl.innerHTML = items
    .map((skill, index) => {
      const isEditing = editingSkillRow.type === type && editingSkillRow.index === index;

      if (isEditing) {
        return `
          <li class="managed-skill-item">
            <input
              type="text"
              class="form-input"
              id="inline-skill-edit-input"
              value="${escapeHtml(skill)}"
              aria-label="Edit skill name"
            />
            <div class="managed-skill-actions">
              <button type="button" class="btn-text-action" data-skill-save="${type}" data-skill-index="${index}">Save</button>
              <button type="button" class="btn-text-action btn-text-danger" data-skill-cancel="true">Cancel</button>
            </div>
          </li>
        `;
      }

      return `
        <li class="managed-skill-item">
          <span class="managed-skill-name">${escapeHtml(skill)}</span>
          <div class="managed-skill-actions">
            <button type="button" class="btn-text-action" data-skill-edit="${type}" data-skill-index="${index}">Edit</button>
            <button type="button" class="btn-text-action btn-text-danger" data-skill-remove="${type}" data-skill-index="${index}">Remove</button>
          </div>
        </li>
      `;
    })
    .join("");
}

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* ==========================================================================
   8. FORM HANDLERS (OFFER SKILL, PROFILE EDIT, CONTACT US)
   ========================================================================== */

function handleOfferSkillSubmit(event) {
  event.preventDefault();

  const currentUser = getCurrentUser();
  if (!currentUser) {
    showToast("Please sign in or create a demo account before offering a skill.", "error");
    openAuthModal("register");
    return;
  }

  const nameEl = document.getElementById("offer-skill-name");
  const catEl = document.getElementById("offer-skill-category");
  const levelEl = document.getElementById("offer-skill-level");
  const modeEl = document.getElementById("offer-learning-mode");
  const descEl = document.getElementById("offer-skill-desc");

  const skillName = nameEl.value.trim();
  const category = catEl.value;
  const level = levelEl.value;
  const learningMode = modeEl.value;
  const description = descEl.value.trim();

  // Clear previous errors
  document.getElementById("err-offer-name").textContent = "";
  document.getElementById("err-offer-category").textContent = "";
  document.getElementById("err-offer-level").textContent = "";
  document.getElementById("err-offer-mode").textContent = "";
  document.getElementById("err-offer-desc").textContent = "";

  let hasError = false;
  if (skillName.length < 2) {
    document.getElementById("err-offer-name").textContent = "Please enter a skill name (at least 2 characters).";
    hasError = true;
  }
  if (!category) {
    document.getElementById("err-offer-category").textContent = "Please select a skill category.";
    hasError = true;
  }
  if (!level) {
    document.getElementById("err-offer-level").textContent = "Please choose your skill level.";
    hasError = true;
  }
  if (!learningMode) {
    document.getElementById("err-offer-mode").textContent = "Please choose Online or In-person.";
    hasError = true;
  }
  if (description.length < 10) {
    document.getElementById("err-offer-desc").textContent = "Please write a short description (at least 10 characters).";
    hasError = true;
  }
  if (hasError) return;

  // Add to public Explore Skills listings
  appState.skills.unshift({
    id: `skill-${Date.now()}`,
    studentId: currentUser.id,
    studentName: currentUser.name,
    skillName,
    category,
    level,
    learningMode,
    description,
    createdAt: new Date().toISOString(),
    isDemoSeed: false,
  });

  // Also add to user's profile skillsOffered if not already present
  const alreadyListed = currentUser.skillsOffered.some(
    (s) => normalizeSkill(s) === normalizeSkill(skillName)
  );
  if (!alreadyListed) {
    currentUser.skillsOffered.push(skillName);
  }

  saveState();
  event.target.reset();
  showToast(`"${skillName}" published to Explore Skills!`, "success");
  navigateTo("explore");
}

function toggleProfileEditMode(isEditing) {
  const user = getCurrentUser();
  if (!user) return;

  const readView = document.getElementById("profile-read-view");
  const editForm = document.getElementById("profile-edit-form");
  const toggleBtn = document.getElementById("toggle-edit-profile-btn");

  if (isEditing) {
    document.getElementById("edit-prof-name").value = user.name;
    document.getElementById("edit-prof-college").value = user.college;
    document.getElementById("edit-prof-dept").value = user.department;
    document.getElementById("edit-prof-year").value = user.year;
    document.getElementById("edit-prof-intro").value = user.intro;
    document.getElementById("err-profile-edit").textContent = "";
    readView.hidden = true;
    editForm.hidden = false;
    toggleBtn.hidden = true;
  } else {
    readView.hidden = false;
    editForm.hidden = true;
    toggleBtn.hidden = false;
  }
}

function handleProfileEditSubmit(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!user) return;

  const name = document.getElementById("edit-prof-name").value.trim();
  const college = document.getElementById("edit-prof-college").value.trim();
  const department = document.getElementById("edit-prof-dept").value.trim();
  const year = document.getElementById("edit-prof-year").value;
  const intro = document.getElementById("edit-prof-intro").value.trim();

  if (!name || !college || !department || !year) {
    document.getElementById("err-profile-edit").textContent = "Name, college, department, and year are required.";
    return;
  }

  user.name = name;
  user.college = college;
  user.department = department;
  user.year = year;
  user.intro = intro;

  // Keep authored skill listings updated with student's current name
  appState.skills.forEach((s) => {
    if (s.studentId === user.id) s.studentName = name;
  });

  saveState();
  toggleProfileEditMode(false);
  updateHeaderAuthButton();
  renderAllViews();
  showToast("Profile updated successfully!", "success");
}

function handleAddProfileSkill(type, inputId) {
  const user = getCurrentUser();
  if (!user) return;

  const input = document.getElementById(inputId);
  const value = input.value.trim();
  if (!value) {
    showToast("Please type a skill name before adding.", "error");
    return;
  }

  const targetList = type === "offered" ? user.skillsOffered : user.skillsWanted;
  const exists = targetList.some((s) => normalizeSkill(s) === normalizeSkill(value));
  if (exists) {
    showToast(`"${value}" is already in your list.`, "error");
    return;
  }

  targetList.push(value);
  input.value = "";
  saveState();
  renderDashboard();
  showToast(`Added "${value}" to your profile.`, "success");
}

function handleContactSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const subject = document.getElementById("contact-subject").value.trim();
  const message = document.getElementById("contact-message").value.trim();

  document.getElementById("err-contact-name").textContent = "";
  document.getElementById("err-contact-email").textContent = "";
  document.getElementById("err-contact-subject").textContent = "";
  document.getElementById("err-contact-message").textContent = "";
  document.getElementById("contact-success-msg").hidden = true;

  let hasError = false;
  if (name.length < 2) {
    document.getElementById("err-contact-name").textContent = "Please enter your name.";
    hasError = true;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("err-contact-email").textContent = "Please enter a valid email address.";
    hasError = true;
  }
  if (subject.length < 3) {
    document.getElementById("err-contact-subject").textContent = "Please enter a subject.";
    hasError = true;
  }
  if (message.length < 10) {
    document.getElementById("err-contact-message").textContent = "Message must be at least 10 characters.";
    hasError = true;
  }
  if (hasError) return;

  event.target.reset();
  document.getElementById("contact-success-msg").hidden = false;
  showToast("Demo contact form validated!", "success");
}

/* ==========================================================================
   9. EVENT WIRING & INITIALIZATION
   ========================================================================== */

function setupEventListeners() {
  // Primary Navigation Links & Triggers
  document.addEventListener("click", (event) => {
    const navLink = event.target.closest("[data-nav]");
    if (navLink) {
      event.preventDefault();
      navigateTo(navLink.getAttribute("data-nav"));
      return;
    }

    const navTrigger = event.target.closest("[data-nav-trigger]");
    if (navTrigger) {
      navigateTo(navTrigger.getAttribute("data-nav-trigger"));
      return;
    }

    const catJump = event.target.closest("[data-category-jump]");
    if (catJump) {
      const category = catJump.getAttribute("data-category-jump");
      document.getElementById("filter-category").value = category;
      navigateTo("explore");
      return;
    }

    const switchDash = event.target.closest("[data-switch-dashtab]");
    if (switchDash) {
      switchDashboardTab(switchDash.getAttribute("data-switch-dashtab"));
      return;
    }

    const dashTabBtn = event.target.closest("[data-dashtab]");
    if (dashTabBtn) {
      switchDashboardTab(dashTabBtn.getAttribute("data-dashtab"));
      return;
    }

    // Exchange Request button
    const reqBtn = event.target.closest("[data-request-student]");
    if (reqBtn) {
      const studentId = reqBtn.getAttribute("data-request-student");
      const skillName = reqBtn.getAttribute("data-request-skill");
      const proposedSkill = reqBtn.getAttribute("data-proposed-skill") || "";
      sendExchangeRequest(studentId, skillName, proposedSkill);
      return;
    }

    // Accept / Reject / Cancel request buttons
    const reqActionBtn = event.target.closest("[data-req-action]");
    if (reqActionBtn) {
      const action = reqActionBtn.getAttribute("data-req-action");
      const reqId = reqActionBtn.getAttribute("data-req-id");
      updateRequestStatus(reqId, action);
      return;
    }

    // Profile inline skill edit / save / remove
    const editSkillBtn = event.target.closest("[data-skill-edit]");
    if (editSkillBtn) {
      editingSkillRow = {
        type: editSkillBtn.getAttribute("data-skill-edit"),
        index: Number(editSkillBtn.getAttribute("data-skill-index")),
      };
      renderDashboard();
      const input = document.getElementById("inline-skill-edit-input");
      if (input) input.focus();
      return;
    }

    const saveSkillBtn = event.target.closest("[data-skill-save]");
    if (saveSkillBtn) {
      const user = getCurrentUser();
      const type = saveSkillBtn.getAttribute("data-skill-save");
      const idx = Number(saveSkillBtn.getAttribute("data-skill-index"));
      const input = document.getElementById("inline-skill-edit-input");
      const newVal = input ? input.value.trim() : "";
      if (user && newVal) {
        const list = type === "offered" ? user.skillsOffered : user.skillsWanted;
        list[idx] = newVal;
        editingSkillRow = { type: null, index: -1 };
        saveState();
        renderDashboard();
        showToast("Skill updated.", "success");
      }
      return;
    }

    if (event.target.closest("[data-skill-cancel]")) {
      editingSkillRow = { type: null, index: -1 };
      renderDashboard();
      return;
    }

    const removeSkillBtn = event.target.closest("[data-skill-remove]");
    if (removeSkillBtn) {
      const user = getCurrentUser();
      if (!user) return;
      const type = removeSkillBtn.getAttribute("data-skill-remove");
      const idx = Number(removeSkillBtn.getAttribute("data-skill-index"));
      const list = type === "offered" ? user.skillsOffered : user.skillsWanted;
      const removed = list.splice(idx, 1);
      editingSkillRow = { type: null, index: -1 };
      saveState();
      renderDashboard();
      showToast(`Removed "${removed[0]}".`);
    }
  });

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  mobileToggle.addEventListener("click", () => {
    const isHidden = mobileDrawer.hidden;
    mobileDrawer.hidden = !isHidden;
    mobileToggle.setAttribute("aria-expanded", isHidden ? "true" : "false");
  });

  // Auth Header & Modal Buttons
  document.getElementById("header-auth-btn").addEventListener("click", () => {
    if (getCurrentUser()) {
      navigateTo("dashboard");
    } else {
      openAuthModal("login");
    }
  });

  document.getElementById("mobile-auth-btn").addEventListener("click", () => {
    closeMobileDrawer();
    if (getCurrentUser()) {
      navigateTo("dashboard");
    } else {
      openAuthModal("login");
    }
  });

  document.getElementById("offer-signin-trigger").addEventListener("click", () => openAuthModal("register"));
  document.getElementById("dash-open-register-btn").addEventListener("click", () => openAuthModal("register"));
  document.getElementById("dash-quick-demo-btn").addEventListener("click", signInAsDemoStudent);
  document.getElementById("modal-demo-login-btn").addEventListener("click", signInAsDemoStudent);
  document.getElementById("dash-logout-btn").addEventListener("click", handleLogout);

  // Modal Controls
  document.getElementById("close-auth-modal-btn").addEventListener("click", closeAuthModal);
  document.getElementById("auth-modal").addEventListener("click", (event) => {
    if (event.target.id === "auth-modal") closeAuthModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAuthModal();
  });
  document.getElementById("tab-login-btn").addEventListener("click", () => switchAuthTab("login"));
  document.getElementById("tab-register-btn").addEventListener("click", () => switchAuthTab("register"));

  // Auth Forms
  document.getElementById("login-form").addEventListener("submit", handleLoginSubmit);
  document.getElementById("register-form").addEventListener("submit", handleRegisterSubmit);

  // Explore Search & Filters
  ["explore-search", "filter-category", "filter-level", "filter-mode"].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener("input", renderExploreSkills);
    el.addEventListener("change", renderExploreSkills);
  });

  const resetFilters = () => {
    document.getElementById("explore-search").value = "";
    document.getElementById("filter-category").value = "all";
    document.getElementById("filter-level").value = "all";
    document.getElementById("filter-mode").value = "all";
    renderExploreSkills();
  };
  document.getElementById("clear-filters-btn").addEventListener("click", resetFilters);
  document.getElementById("empty-reset-filters-btn").addEventListener("click", resetFilters);

  // Offer Skill Form
  document.getElementById("offer-skill-form").addEventListener("submit", handleOfferSkillSubmit);

  // Profile Edit & Skill Tag Forms
  document.getElementById("toggle-edit-profile-btn").addEventListener("click", () => toggleProfileEditMode(true));
  document.getElementById("cancel-edit-profile-btn").addEventListener("click", () => toggleProfileEditMode(false));
  document.getElementById("profile-edit-form").addEventListener("submit", handleProfileEditSubmit);

  document.getElementById("add-offered-skill-form").addEventListener("submit", (event) => {
    event.preventDefault();
    handleAddProfileSkill("offered", "new-offered-skill-input");
  });
  document.getElementById("add-wanted-skill-form").addEventListener("submit", (event) => {
    event.preventDefault();
    handleAddProfileSkill("wanted", "new-wanted-skill-input");
  });

  // Contact Us Form
  document.getElementById("contact-form").addEventListener("submit", handleContactSubmit);

  // Reset Demo Data
  document.getElementById("reset-demo-data-btn").addEventListener("click", () => {
    appState = createDefaultState();
    saveState();
    updateHeaderAuthButton();
    renderAllViews();
    showToast("Demonstration data restored to defaults.");
  });

  // Graceful fallback for hero & about images
  document.querySelectorAll(".hero-image, .about-image").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.parentElement) img.parentElement.classList.add("is-fallback");
    });
  });
}

// Start the application once the DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  updateHeaderAuthButton();
  renderAllViews();
});
