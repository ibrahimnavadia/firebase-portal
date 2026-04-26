const db = firebase.firestore();
const auth = firebase.auth();

const allBlogs = []
async function fetchBlogs() {
    const collection = db.collection('blogs');
    const blogs = await collection.get()
    blogs.forEach((doc) => {
        const data = doc.data()
        const id = doc.id
        allBlogs.push({ ...data, id })
    })
    console.log(allBlogs)
}


function makeBlogCard(blog) {
    const { title, description, id } = blog
    return `<div class="blog-card" id="${id}">
    <h3>${title}</h3>
    <p>${description}</p>
</div>`
}

function renderBlogs(blogs) {
    const blogsContainer = document.getElementById('blogs-wrapper');
    blogs.forEach((blog) => {
        const blogCard = makeBlogCard(blog)
        blogsContainer.innerHTML += blogCard
    })
}


fetchBlogs().then(() => {
    renderBlogs(allBlogs)
})


auth.onAuthStateChanged((user) => {
    if (user) {
        console.log("User is logged in", user)
    } else {
        console.log("User is logged out")
    }
})
