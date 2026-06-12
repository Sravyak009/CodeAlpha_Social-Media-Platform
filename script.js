let posts = [];

function createPost() {
    const username = document.getElementById("username").value;
    const content = document.getElementById("postContent").value;

    if (username === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    const post = {
        username,
        content,
        likes: 0,
        comments: []
    };

    posts.unshift(post);

    document.getElementById("postContent").value = "";

    displayPosts();
}

function displayPosts() {
    const postsContainer = document.getElementById("posts");

    postsContainer.innerHTML = "";

    posts.forEach((post, index) => {
        postsContainer.innerHTML += `
            <div class="post">
                <h3>${post.username}</h3>
                <p>${post.content}</p>

                <button onclick="likePost(${index})">
                    ❤️ ${post.likes}
                </button>

                <button onclick="commentPost(${index})">
                    💬 Comment
                </button>

                <ul>
                    ${post.comments.map(c => `<li>${c}</li>`).join("")}
                </ul>
            </div>
        `;
    });
}

function likePost(index) {
    posts[index].likes++;
    displayPosts();
}

function commentPost(index) {
    const comment = prompt("Enter your comment");

    if (comment) {
        posts[index].comments.push(comment);
        displayPosts();
    }
}

let isFollowing = false;

function toggleFollow() {
    const btn = document.getElementById("followBtn");

    if (isFollowing) {
        btn.innerText = "Follow";
    } else {
        btn.innerText = "Following";
    }

    isFollowing = !isFollowing;
}