const db = firebase.firestore();
const auth = firebase.auth();

const allBlogs = []

auth.onAuthStateChanged(async (user) => {
    if (!user) {
        location.href = "login/index.html"
    } else {
        await fetchBlogs(user.uid)
        renderBlogs(allBlogs)
    }
})

async function fetchBlogs(userId) {
    const collection = db.collection('blogs');
    const query = collection.where("createdBy", "==", userId);
    const blogs = await query.get();
    blogs.forEach((doc) => {
        const data = doc.data()
        const id = doc.id
        allBlogs.push({ ...data, id })
    })
    console.log(allBlogs)
}f

function editBlog(blogId) {
    location.href = `edit/index.html?blogId=${blogId}`
}

function makeBlogCard(blog) {
    const { title, description, id } = blog
    return `<div class="blog-card" id="${id}">
    <h3>${title}</h3>
    <p>${description}</p>
    <button onclick="editBlog('${id}')">Edit</button>
</div>`
}

function renderBlogs(blogs) {
    const blogsContainer = document.getElementById('blogs-wrapper');
    blogs.forEach((blog) => {
        const blogCard = makeBlogCard(blog)
        blogsContainer.innerHTML += blogCard
    })
}

