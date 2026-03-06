const commentsList = document.getElementById("commentsList");
const form = document.getElementById("commentForm");

function loadComments() {

    fetch("/comments")
    .then(res => res.json())
    .then(data => {

        commentsList.innerHTML = "";

        data.forEach(c => {

            const li = document.createElement("li");
            li.textContent = `${c.author}: ${c.comment}`;

            commentsList.appendChild(li);

        });

    });

}

form.addEventListener("submit", e => {

    e.preventDefault();

    const author = document.getElementById("author").value;
    const comment = document.getElementById("comment").value;

    fetch("/comments", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            author: author,
            comment: comment
        })
    })
    .then(res => res.json())
    .then(() => {

        form.reset();
        loadComments();

    });

});

loadComments();