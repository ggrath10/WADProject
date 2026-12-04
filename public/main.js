async function fetchData(route = '', data = {}, methodType) {
    const response = await fetch(route, {
        method: methodType,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        return await response.json();
    } else {
        throw await response.json();
    }
}

// Set current user
function setCurrentUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
}

// Get current user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('user'));
}

// Remove current user
function removeCurrentUser() {
    localStorage.removeItem('user');
}

let navbar = document.querySelector("nav ul");

if (navbar) {
    if (getCurrentUser()) {
        navbar.innerHTML = `
            <li><a href="post.html">Create Post</a></li>
            <li><a href="#" id="logout">Logout</a></li>
        `;
    } else {
        navbar.innerHTML = `
            <li><a href="register.html">Register</a></li>
            <li><a href="login.html">Login</a></li>
        `;
    }
}

let logout = document.getElementById("logout");

if (logout) {
    logout.addEventListener("click", (e) => {
        e.preventDefault();
        removeCurrentUser();
        window.location.href = "login.html";
    });
}

export { fetchData, setCurrentUser, getCurrentUser, removeCurrentUser };