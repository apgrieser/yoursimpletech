
let posts = [];

// Load posts from JSON
async function loadPosts() {
  const res = await fetch('posts.json');
  posts = await res.json();
  displayPosts();
}

function displayPosts() {
  const container = document.getElementById('postContainer');
  container.innerHTML = '';
  posts.forEach(post => {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    postDiv.innerHTML = `
      <h2>${post.title}</h2>
      <p><em>${post.date}</em></p>
      ${post.image ? `<img src="${post.image}" alt="">` : ''}
      <div>${post.content}</div>
      <button onclick="editPost(${post.id})">Edit</button>
      <button onclick="deletePost(${post.id})">Delete</button>
    `;
    container.appendChild(postDiv);
  });
}

// Show form to add or edit
document.getElementById('newPostBtn').addEventListener('click', () => {
  showForm();
});

document.getElementById('cancelBtn').addEventListener('click', hideForm);

function showForm(post = null) {
  const section = document.getElementById('postFormSection');
  const formTitle = document.getElementById('formTitle');
  section.classList.remove('hidden');
  if (post) {
    formTitle.textContent = 'Edit Post';
    document.getElementById('postId').value = post.id;
    document.getElementById('postTitle').value = post.title;
    document.getElementById('postDate').value = post.date;
    document.getElementById('postImage').value = post.image || '';
    document.getElementById('postContent').value = post.content;
  } else {
    formTitle.textContent = 'New Post';
    document.getElementById('postForm').reset();
    document.getElementById('postId').value = '';
  }
}

function hideForm() {
  document.getElementById('postFormSection').classList.add('hidden');
}

// Handle form submission
document.getElementById('postForm').addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('postId').value;
  const newPost = {
    id: id ? parseInt(id) : Date.now(),
    title: document.getElementById('postTitle').value,
    date: document.getElementById('postDate').value,
    image: document.getElementById('postImage').value,
    content: document.getElementById('postContent').value
  };

  if (id) {
    // Update existing
    const index = posts.findIndex(p => p.id == id);
    posts[index] = newPost;
  } else {
    // Add new
    posts.push(newPost);
  }
  displayPosts();
  hideForm();
});

function editPost(id) {
  const post = posts.find(p => p.id === id);
  showForm(post);
}

function deletePost(id) {
  if (confirm('Delete this post?')) {
    posts = posts.filter(p => p.id !== id);
    displayPosts();
  }
}

loadPosts();