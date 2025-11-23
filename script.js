// Dummy Coordinator Login (can be kept or later checked against backend)
const coordinatorAccount = { email: "admin@college.com", password: "admin" };

// Student database from localStorage (array of objects {name, roll, email, password})
let students = JSON.parse(localStorage.getItem("students")) || [];

// Company list from localStorage
let companies = JSON.parse(localStorage.getItem("companies")) || [];

/* -------------------- UI: Tabs -------------------- */
function showTab(tabName) {
  const tabLogin = document.getElementById('tab-login');
  const tabSignup = document.getElementById('tab-signup');
  const panelLogin = document.getElementById('panel-login');
  const panelSignup = document.getElementById('panel-signup');

  if (tabName === 'login') {
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
    panelLogin.classList.remove('hidden');
    panelSignup.classList.add('hidden');
    clearErrors();
  } else {
    tabSignup.classList.add('active');
    tabLogin.classList.remove('active');
    panelSignup.classList.remove('hidden');
    panelLogin.classList.add('hidden');
    clearErrors();
  }
}

function clearFormInputs() {
  // clear all login & signup & company fields
  [
    'email','password',
    'signupName','signupRoll','signupEmail','signupPassword',
    'companyName','visitDate','criteria'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  clearErrors();
}


/* -------------------- LOGIN -------------------- */
function login() {
  const role = document.getElementById("role").value;
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  error.textContent = '';

  if (!email || !password) {
    error.textContent = "Please enter email and password.";
    return;
  }

  if (role === 'coordinator') {
    if (email === coordinatorAccount.email && password === coordinatorAccount.password) {
      enterCoordinator();
    } else {
      error.textContent = "Invalid coordinator credentials.";
    }
    return;
  }

  // Student login
  const matched = students.find(s => (s.email === email || s.roll === email) && s.password === password);
  if (matched) {
    enterStudent(matched);
  } else {
    error.textContent = "Invalid student email/roll or password.";
  }
}

/* -------------------- SIGNUP (inline on same page) -------------------- */
function signup() {
  const name = document.getElementById("signupName").value.trim();
  const roll = document.getElementById("signupRoll").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const err = document.getElementById("signupError");
  err.textContent = '';

  if (!name || !email || !password) {
    err.textContent = "Name, email and password are required.";
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    err.textContent = "Enter a valid email address.";
    return;
  }

  const existsEmail = students.some(s => s.email.toLowerCase() === email.toLowerCase());
  if (existsEmail) {
    err.textContent = "Email is already registered. Please login.";
    return;
  }

  if (roll) {
    const existsRoll = students.some(s => s.roll && s.roll.toLowerCase() === roll.toLowerCase());
    if (existsRoll) {
      err.textContent = "Roll number already registered.";
      return;
    }
  }

  // Save student
  const student = { name, roll, email, password };
  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));

  // Clear all input fields (signup + login)
  clearFormInputs();

  // Switch to login tab (empty fields)
  showTab('login');

  alert("Account created successfully. Please sign in.");
}

/* -------------------- DASHBOARDS -------------------- */
function enterStudent(student) {
  document.getElementById('panel-login').classList.add('hidden');
  document.getElementById('panel-signup').classList.add('hidden');
  document.getElementById('student-dashboard').classList.remove('hidden');
  document.getElementById('coordinator-dashboard').classList.add('hidden');
  populateStudentCompanies();
}

function enterCoordinator() {
  document.getElementById('panel-login').classList.add('hidden');
  document.getElementById('panel-signup').classList.add('hidden');
  document.getElementById('student-dashboard').classList.add('hidden');
  document.getElementById('coordinator-dashboard').classList.remove('hidden');
  updateCompanyList();
}

function logout() {
  // hide dashboards and show login tab
  document.getElementById('student-dashboard').classList.add('hidden');
  document.getElementById('coordinator-dashboard').classList.add('hidden');
  showTab('login');
  document.getElementById('panel-login').classList.remove('hidden');
  clearFormInputs();
}

function clearFormInputs() {
  // clear login & signup inputs
  ['email','password','signupName','signupRoll','signupEmail','signupPassword','companyName','visitDate','criteria'].forEach(id=>{
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  clearErrors();
}

/* -------------------- COMPANY FUNCTIONS -------------------- */
function addCompany() {
  const name = document.getElementById("companyName").value.trim();
  const date = document.getElementById("visitDate").value;
  const criteria = document.getElementById("criteria").value.trim();

  if (!name || !date || !criteria) {
    alert("Please fill all fields!");
    return;
  }

  companies.push({ name, date, criteria });
  localStorage.setItem("companies", JSON.stringify(companies));
  updateCompanyList();
  clearFormInputs();
}

function updateCompanyList() {
  const list = document.getElementById("admin-company-list");
  list.innerHTML = "";
  companies.forEach((c, idx) => {
    const li = document.createElement("li");
    li.textContent = `${c.name} — ${c.date} — ${c.criteria}`;
    list.appendChild(li);
  });
}

function populateStudentCompanies() {
  const list = document.getElementById("company-list");
  list.innerHTML = "";
  companies.forEach(c => {
    const li = document.createElement("li");
    li.textContent = `${c.name} — Date: ${c.date} — Criteria: ${c.criteria}`;
    list.appendChild(li);
  });
}

/* -------------------- Init -------------------- */
// show login tab by default
showTab('login');
// render lists if already have companies (best for coordinator view)
updateCompanyList();
