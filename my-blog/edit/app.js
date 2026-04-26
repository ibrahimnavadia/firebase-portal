
const db = firebase.firestore();
const auth = firebase.auth();
let loggedInUser = null

const titleEl = document.getElementById('title');
const descriptionEl = document.getElementById('description');

auth.onAuthStateChanged((user) => {
    if (!user) {
        location.href = "login/index.html"
    } else {
        loggedInUser = user
    }
})

async function handleBlogEdit() {

    try {


        const title = titleEl.value
        const description = descriptionEl.value
        const collection = db.collection('blogs');
        const docRef = collection.doc(blogId)
        await docRef.update({
            title,
            description,
            updatedAtNew: new Date().getTime()
        });
        alert("Your blog has been updated")
        // titleEl.value = ""
        // descriptionEl.value = ""
    } catch (error) {
        console.error(error)
    }


}

async function fetchBlog(blogId) {
    const collection = db.collection('blogs');
    const doc = await collection.doc(blogId).get();
    const data = doc.data();

    titleEl.value = data.title
    descriptionEl.value = data.description

    return data
}

const submitBtn = document.getElementById('edit');
submitBtn.addEventListener('click', handleBlogEdit);



const blogId = location.href.split("?")[1].split("=")[1]
fetchBlog(blogId)
