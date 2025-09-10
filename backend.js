const url = "https://prelim-exam.onrender.com";
const form = document.getElementById('form');
const responseOutput = document.getElementById('responseOutput');
const choice = document.getElementById('function');
const funcsec = document.querySelectorAll('.form-section');

function showfield() {
    funcsec.forEach(f => f.classList.add('hidden'));
    const selected = choice.value;
    document.getElementById(selected + 'field').classList.remove('hidden');
}
choice.addEventListener('change', showfield);
showfield();

form.onsubmit = async function(e) {
    e.preventDefault();
    let res;
    try {
        if (choice.value === "signup") {
            res = await fetch(url + "/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: document.getElementById('username').value,
                    password: document.getElementById('password').value,
                    age: document.getElementById('age').value
                })
            });
        } else if (choice.value === "login") {
            res = await fetch(url + "/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: document.getElementById('loginusername').value,
                    password: document.getElementById('loginpassword').value,
                    authKey: document.getElementById('authkey').value
                })
            });
        } else if (choice.value === "editusername") {
            res = await fetch(url + "/users/" + document.getElementById('userId').value, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: document.getElementById('editusername').value
                })
            });
        } else if (choice.value === "addpet") {
            res = await fetch(url + "/pets/new", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ownerId: document.getElementById('userId').value,
                    name: document.getElementById('petname').value,
                    type: document.getElementById('pettype').value
                })
            });
        } else if (choice.value === "viewuserpets") {
            res = await fetch(url + "/users/" + document.getElementById('userId').value + "/pets");
        } else if (choice.value === "viewallpets") {
            res = await fetch(url + "/pets?userId=" + document.getElementById('userId').value);
        } else if (choice.value === "petcount") {
            res = await fetch(url + "/stats/pets/count");
        } else if (choice.value === "deletepet") {
            res = await fetch(url + "/pets/" + document.getElementById('petId').value, { method: "DELETE" });
        } else if (choice.value === "oldyoungusers") {
            res = await fetch(url + "/stats/users/ages");
        } else if (choice.value === "usercount") {
            res = await fetch(url + "/stats/users/count");
        } else if (choice.value === "logout") {
            res = await fetch(url + "/logout", { method: "POST" });
        }
        const data = await res.json();
        responseOutput.textContent = JSON.stringify(data, null, 2);
    } catch (e) {
        alert(e.message);
    }
}