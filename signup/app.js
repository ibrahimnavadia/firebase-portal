const auth = firebase.auth();

async function handleSignup(event) {
    try {

        event.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const credentials = await auth.createUserWithEmailAndPassword(email, password)
        const uid = credentials.user.uid
        alert("Your account has been created")
        location.href = "index.html"
    } catch (error) {
        console.error(error)
    }
}


const signupBtn = document.getElementById('signup');
signupBtn.addEventListener('click', handleSignup);