/**
 * Biotech Insights - Interactive Features
 */

// 1. Function to add comments to specific blog posts
function addComment(button) {
    // Navigate the DOM to find the parent section of the clicked button
    const commentSection = button.parentElement;
    const name = commentSection.querySelector('.name').value.trim();
    const message = commentSection.querySelector('.message').value.trim();
    const commentList = commentSection.querySelector('.comment-list');

    // Basic validation
    if (!name || message ) {
        alert("Please fill all fields");
        return;
    }

    // Create the comment element
    const commentDiv = document.createElement('div');
    commentDiv.classList.add('user-comment');
    
    // Get current date for the comment
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString(undefined, options);

    commentDiv.innerHTML = `
        <p><strong>${name}</strong> <span style="font-size: 0.8rem; color: #888;">on ${today}</span></p>
        <p>${message}</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 10px 0;">
    `;

    // Append to the list and clear inputs
    commentList.appendChild(commentDiv);
    section.querySelector('.name').value = "";
    section.querySelector('.message').value = "";
}

// 2. Search Functionality to filter blog cards
document.getElementById("searchBar").addEventListener("keyup", function () {
    const value = this.value.toLowerCase();
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const text = card.innerText.toLowerCase();

        if (text.includes(value)) {
            card.style.display = "flex";
            card.nextElementSibling.style.display = "block";
        } else {
            card.style.display = "none";
            card.nextElementSibling.style.display = "none";
        }
    });
});

// 3. Smooth handling for the "Read More" buttons (Simulated)
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const extra = btn.previousElementSibling;

        extra.style.display =
            extra.style.display === "block" ? "none" : "block";
    });
});

// Active Nav Highlight
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function () {
        links.forEach(l => l.classList.remove("active"));
        this.classList.add("active");
    });
});

// Dynamic Footer Year
document.querySelector("footer p").innerText =
    `© ${new Date().getFullYear()} Biotech Insights`;