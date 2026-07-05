const API_URL = "/api/auth";

function toggleForm(formId) {
    document.getElementById('registerForm').classList.add('id-hidden');
    document.getElementById('loginForm').classList.add('id-hidden');
    document.getElementById(formId).classList.remove('id-hidden');
}

async function register() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const role = document.getElementById('regRole').value;

    if(!name || !email || !password) {
        alert("Please fill all fields!");
        return;
    }

    const userData = { name, email, password, role };

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const result = await response.text();
        alert(result);
        if(response.ok) {
            toggleForm('loginForm');
        }
    } catch (error) {
        alert("Error connecting to backend!");
    }
}

async function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if(!email || !password) {
        alert("Please fill all fields!");
        return;
    }

    const loginData = { email, password };

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(loginData)
        });

        if (response.ok) {
            const user = await response.json();
            alert(`Welcome back, ${user.name}! Role: ${user.role}`);
        } else {
            const errorText = await response.text();
            alert(errorText);
        }
    } catch (error) {
        alert("Error connecting to backend!");
    }
}