import { fetchData, getCurrentUser } from "./main.js";

let currentUser = getCurrentUser();

if (!currentUser) {
    window.location.href = "login.html";
}

let postForm = document.getElementById("postForm");

postForm.addEventListener("submit", createPost);

let imageInput = document.getElementById("image");
let imagePreview = document.getElementById("imagePreview");

imageInput.addEventListener("change", () => {
    if (imageInput.files.length > 0) {
        imagePreview.src = URL.createObjectURL(imageInput.files[0]);
        imagePreview.style.display = "block";
    } else {
        imagePreview.removeAttribute("src");
        imagePreview.style.display = "none";
    }
});

function createPost(e) {
    e.preventDefault();

    let postText = document.getElementById("post").value;

    let post = {
        caption: postText.trim() || null,
        image: imageInput.value.trim() || null,
        userId: currentUser.UserID
    };

    fetchData('/post/createPost', post, "POST")
        .then(data => {
            if (!data.message) {
                alert("Post created successfully!");
                postForm.reset();
                imagePreview.removeAttribute("src");
                imagePreview.style.display = "none";
            }
        })
        .catch(err => {
            alert(err.message);
        });
}
