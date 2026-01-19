// Select the feed container
const feed = document.querySelector('.feed');

// Sample posts array (replace with posts from posts folder later)
const posts = [
  {
    title: "Post 1: The Power of Focus",
    text: "Focus on one key idea each day. Small consistent steps lead to massive results over time."
  },
  {
    title: "Post 2: Daily Microlearning",
    text: "Bite-sized lessons every day help you retain knowledge better than long sessions."
  }
];

// Function to render posts
function renderPosts() {
  feed.innerHTML = ""; // Clear feed
  posts.forEach((post, index) => {
    const postEl = document.createElement('div');
    postEl.classList.add('post');

    postEl.innerHTML = `
      <h2 class="post-title">${post.title}</h2>
      <p class="post-text">${post.text}</p>
      <button class="share-btn" onclick="sharePost(${index})">Share</button>
    `;
    feed.appendChild(postEl);
  });
}

// Function to share a post (basic copy to clipboard for now)
function sharePost(index) {
  const post = posts[index];
  const textToShare = `${post.title}\n${post.text}`;
  navigator.clipboard.writeText(textToShare).then(() => {
    alert("Post copied! Share it anywhere.");
  });
}

// Initial render
renderPosts();
