
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload

    const mobile = document.getElementById("mobile").value;
    const password = document.getElementById("password").value;

    console.log("Mobile:", mobile);
    console.log("Password:", password);

    // Example API call
    fetch('/api/login', {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json'
        },
        body: JSON.stringify({ mobile, password })
    })
    .then(res => res.json())
    .then(data => {
        alert("Login Success");
        console.log(data);
    })
    .catch(err => {
        console.error(err);
        alert("Login Failed");
    });
});