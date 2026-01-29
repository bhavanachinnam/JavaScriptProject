(function protectDashboard() {
    let currentUser = localStorage.getItem("currentUser");

    if (!currentUser && window.location.pathname.includes("dashboard.html")) {
        alert("Please login first");
        window.location.href = "index.html";
    }
})();

// Load users and posts from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];
let posts = JSON.parse(localStorage.getItem("posts")) || [];

// Preload default users if localStorage is empty
if (users.length === 0) {
    users = [
        { username: "Basheer", password: "123", skills: ["Java","Html","css","bootstrap","javascript"] },
        { username: "Mounika", password: "123", skills: ["mysql"] },
        { username: "Bhavana", password: "123", skills: ["java","html","css"] },
        { username: "bhanu", password: "123", skills: ["java"] }
    ];
    localStorage.setItem("users", JSON.stringify(users));
}

// Preload default posts if localStorage is empty
if (posts.length === 0) {
    posts = [
        {
            user: "Basheer",
            content: "Seasoned professional with proven experience in Software Developer Role. Looking for an opportunity to apply leadership, strategic planning, and problem-solving skills to achieve company objectives and personal growth.",
            likes: 0,
            comments: []
        },
        {
            user: "Mounika",
            content: "I am actively looking for an entry-level IT job. I am a Java Full Stack fresher and eager to learn, contribute, and improve my technical skills.",
            likes: 0,
            comments: []
        },
        {
            user: "Bhavana",
            content: "I am a fresher learning Java Full Stack development. Currently improving my skills in Java, HTML, CSS, and JavaScript. Excited to build real-world projects and grow as a developer 🚀",
            likes: 0,
            comments: []
        },
        {
            user: "bhanu",
            content: "I am actively looking for an entry-level IT job. I am a Java Full Stack fresher and eager to learn, contribute, and improve my technical skills.",
            likes: 3,
            comments: []
        }
    ];
    localStorage.setItem("posts", JSON.stringify(posts));
}

/* SIGNUP */
function signup() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        document.getElementById("msg").innerText = "Please fill all fields";
        return;
    }

    let exists = users.find(u => u.username === username);
    if (exists) {
        document.getElementById("msg").innerText = "User already exists";
        return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));
    document.getElementById("msg").innerText = "Signup successful! Please login.";
}

/* LOGIN */
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let validUser = users.find(
        u => u.username === username && u.password === password
    );

    if (validUser) {
        localStorage.setItem("currentUser", username);
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("msg").innerText = "Invalid username or password";
    }
}

/* CREATE POST */
function createPost() {
    let content = document.getElementById("postContent").value;
    if (content === "") {
        alert("Post cannot be empty");
        return;
    }

    let currentUser = localStorage.getItem("currentUser");

    let post = {
        user: currentUser,
        content: content,
        likes: 0,
        comments: []
    };

    posts.unshift(post);
    localStorage.setItem("posts", JSON.stringify(posts));

    // Clear the textarea and focus back
    let textarea = document.getElementById("postContent");
    textarea.value = "";
    textarea.focus();

    renderFeed();
}

/* COMMENT */
function commentPost(postIndex) {
    let commentText = prompt("Enter your comment");
    if (!commentText) return;

    let currentUser = localStorage.getItem("currentUser");

    posts[postIndex].comments.push({
        user: currentUser,
        text: commentText
    });

    localStorage.setItem("posts", JSON.stringify(posts));
    renderFeed();
}

/* RENDER FEED */
function renderFeed(highlightUser = null) {
    let feed = document.getElementById("feed");
    if (!feed) return;

    feed.innerHTML = "";

    posts.forEach((p, postIndex) => {
        let div = document.createElement("div");

        // Highlight if matches the search user
        if (highlightUser && p.user === highlightUser) {
            div.style.border = "2px solid #5a67d8";
            div.style.backgroundColor = "#f0f4ff";
        }

        let commentsHTML = "";

        p.comments.forEach((c, commentIndex) => {
            commentsHTML += `
                <div style="margin-left:15px; background:#f5f7ff; padding:8px 10px; border-radius:6px; margin-top:5px; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <b>${c.user}:</b> ${c.text}
                    </div>
                    <button 
                        style="background:#ff4d4d; border:none; border-radius:4px; padding:2px 6px; cursor:pointer; font-size:12px;"
                        onclick="deleteComment(${postIndex}, ${commentIndex})">
                        ❌
                    </button>
                </div>
            `;
        });

        div.innerHTML = `
            <b>${p.user}</b>
            <p>${p.content}</p>

            <button onclick="likePost(${postIndex})">
                👍 Like (${p.likes})
            </button>

            <button onclick="dislikePost(${postIndex})">
                👎 Dislike
            </button>

            <button onclick="commentPost(${postIndex})">
                💬 Comment
            </button>

            <button onclick="deletePost(${postIndex})">
                🗑️ Delete
            </button>

            <div style="margin-top:10px;">
                ${commentsHTML || "<i>No comments yet</i>"}
            </div>
        `;

        feed.appendChild(div);
    });

    // Scroll to first highlighted post if any
    if (highlightUser) {
        const firstPost = Array.from(feed.children).find(
            child => child.querySelector("b").innerText === highlightUser
        );
        if (firstPost) {
            firstPost.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }
}

/* LIKE */
function likePost(postIndex) {
    posts[postIndex].likes++;
    localStorage.setItem("posts", JSON.stringify(posts));
    renderFeed();
}

/* DISLIKE */
function dislikePost(postIndex) {
    if (posts[postIndex].likes > 0) {
        posts[postIndex].likes--;
    }
    localStorage.setItem("posts", JSON.stringify(posts));
    renderFeed();
}

/* ADD SKILLS */
function addSkills() {
    let skillsInput = document.getElementById("skills").value;
    if (skillsInput === "") {
        alert("Please enter skills");
        return;
    }

    let currentUser = localStorage.getItem("currentUser");
    let users = JSON.parse(localStorage.getItem("users")) || [];

    for (let user of users) {
        if (user.username === currentUser) {
            user.skills = skillsInput.split(",").map(s => s.trim());
            break;
        }
    }

    localStorage.setItem("users", JSON.stringify(users));
    alert("Skills saved successfully");
    showSkills();
}

/* SHOW SKILLS */
function showSkills() {
    let skillList = document.getElementById("skillList");
    if (!skillList) return;

    let currentUser = localStorage.getItem("currentUser");
    let users = JSON.parse(localStorage.getItem("users")) || [];

    for (let user of users) {
        if (user.username === currentUser && user.skills) {
            skillList.innerText = "Skills: " + user.skills.join(", ");
            return;
        }
    }

    skillList.innerText = "Skills: Not added yet";
}

/* SEARCH BY SKILL */
function searchBySkill() {
    let skill = document.getElementById("searchSkill").value.toLowerCase();
    let resultsDiv = document.getElementById("searchResults");

    resultsDiv.innerHTML = "";

    if (skill === "") {
        alert("Please enter a skill");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let matchedUsers = users.filter(
        u => u.skills && u.skills.some(s => s.toLowerCase() === skill)
    );

    if (matchedUsers.length === 0) {
        resultsDiv.innerText = "No developers found";
        return;
    }

    matchedUsers.forEach(user => {
        let div = document.createElement("div");
        div.innerHTML = `
            <b>${user.username}</b><br>
            Skills: ${user.skills.join(", ")}
        `;
        div.style.cursor = "pointer";

        // On click, highlight posts in feed section
        div.onclick = () => {
            renderFeed(user.username);
        };

        resultsDiv.appendChild(div);
    });
}

/* DELETE COMMENT */
function deleteComment(postIndex, commentIndex) {
    let confirmDelete = confirm("Delete this comment?");
    if (!confirmDelete) return;

    posts[postIndex].comments.splice(commentIndex, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    renderFeed();
}

/* DELETE POST */
function deletePost(postIndex) {
    let currentUser = localStorage.getItem("currentUser");

    if (posts[postIndex].user !== currentUser) {
        alert("You can delete only your own post");
        return;
    }

    let confirmDelete = confirm("Are you sure you want to delete this post?");
    if (!confirmDelete) return;

    posts.splice(postIndex, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    renderFeed();
}

/* LOGOUT */
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

/* PAGE LOAD */
window.onload = function () {
    renderFeed();
    showSkills();
};
