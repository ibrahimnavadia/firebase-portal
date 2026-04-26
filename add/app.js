
const db = firebase.firestore();
const auth = firebase.auth();
let loggedInUser = null

auth.onAuthStateChanged((user) => {
    if (!user) {
        location.href = "login/index.html"
    } else {
        loggedInUser = user
    }
})

async function handleBlogAdd() {

    try {

        const titleEl = document.getElementById('title');
        const descriptionEl = document.getElementById('description');

        const title = titleEl.value
        const description = descriptionEl.value

        const collection = db.collection('blogs');
        const doc = await collection.add({
            title,
            description,
            createdBy: loggedInUser.uid,
            createdAt: new Date().getTime()
        });
        const result = doc.id
        if (result) {
            alert("Your blog has been published")
            titleEl.value = ""
            descriptionEl.value = ""
        }
    } catch (error) {
        console.error(error)
    }


}

const submitBtn = document.getElementById('add');
submitBtn.addEventListener('click', handleBlogAdd);

