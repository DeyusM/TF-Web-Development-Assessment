function toggleTheme() {
    const body = document.body;
    
    body.classList.toggle("light-theme");
    const btn = document.getElementById("theme-btn");
    if (body.classList.contains("light-theme")) {
        btn.innerText = "Dark Mode";
    } else {
        btn.innerText = "Light Mode";
    }
}