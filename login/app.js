const auth = firebase.auth();

async function handleLogin(event) {
    try {

        event.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const credentials = await auth.signInWithEmailAndPassword(email, password)
        const uid = credentials.user.uid
        alert("You have been logged in")
        location.pathname = "file:///C:/Users/Z%20BoOk/OneDrive/Documents/blog-firebase/index.html"
    } catch (error) {
        console.error(error)
    }
}


const loginBtn = document.getElementById('login');
loginBtn.addEventListener('click', handleLogin);