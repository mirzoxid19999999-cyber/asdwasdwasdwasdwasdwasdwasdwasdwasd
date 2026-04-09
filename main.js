const loginForm = document.getElementById('loginForm');
const loginInput = document.getElementById('loginInput');
const passwordInput = document.getElementById('passwordInput');
const errorMsg = document.getElementById('errorMsg');
const eyeBTN = document.getElementById('koz');

// --- Toggle Password Visibility ---
const showPassword = () => {
    passwordInput.type = "text";
    eyeBTN.innerHTML = '<i class="fa-solid fa-eye"></i>';
};

const hidePassword = () => {
    passwordInput.type = "password";
    eyeBTN.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
};

eyeBTN.addEventListener('mousedown', showPassword);
eyeBTN.addEventListener('mouseup', hidePassword);
eyeBTN.addEventListener('mouseleave', hidePassword); // Safety check

// --- Login Logic ---
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const loginValue = loginInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    // Ensure 'students' array exists and is accessible here
    const findstudent = sstudents.find((oquvchi) => {
        return oquvchi.login === loginValue && oquvchi.password === passwordValue;
    });

    if (findstudent) {
        // Success: Clear any old errors and redirect

        localStorage.setItem("user", JSON.stringify(findstudent));
        window.location.href = "./dashboard.html";
    } else {
        // Failure: Give the user feedback
        alert("Loginn yoki parol xato")
    }
});
