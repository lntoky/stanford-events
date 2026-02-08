const VALID_USERS = {
    'admin': 'stanford2024',
    'hotesse': 'accueil123'
};

function login(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMessage');

    if (VALID_USERS[username] && VALID_USERS[username] === password) {
        sessionStorage.setItem('stanford_logged_in', 'true');
        sessionStorage.setItem('stanford_user', username);
        window.location.href = 'app.html';
    } else {
        errorMsg.style.display = 'block';
        setTimeout(() => {
            errorMsg.style.display = 'none';
        }, 3000);
    }
}