// Send button click
document.getElementById("send-btn").addEventListener("click", sendMessage);

// Enter key press
document.getElementById("user-input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Prevent form submit
        sendMessage();
    }
});

async function sendMessage() {
    const inputField = document.getElementById("user-input");
    const userText = inputField.value.trim();
    if (!userText) return;

    displayMessage(userText, "user");
    inputField.value = "";

    try {
        // Show typing indicator
        const typingIndicator = showTypingIndicator();

        // Send to backend
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: userText })
        });

        const data = await response.json();

        typingIndicator.remove();
        displayMessage(data.reply, "bot");

    } catch (error) {
        console.error("Error:", error);
        displayMessage("Error: Unable to reach the server.", "bot");
    }
}

function displayMessage(text, sender) {
    const chatBox = document.getElementById("chat-box");

    const div = document.createElement("div");
    div.className = sender === "user"
        ? "bg-blue-500 text-white p-3 rounded-lg max-w-xs ml-auto"
        : "bg-gray-200 text-gray-800 p-3 rounded-lg max-w-xs";

    div.innerText = text;

    const wrapper = document.createElement("div");
    wrapper.className = "flex " + (sender === "user" ? "justify-end" : "justify-start");
    wrapper.appendChild(div);

    chatBox.appendChild(wrapper);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll
}

// Typing indicator
function showTypingIndicator() {
    const chatBox = document.getElementById("chat-box");

    const dots = document.createElement("div");
    dots.className = "bg-gray-300 text-gray-600 p-3 rounded-lg max-w-xs animate-pulse";
    dots.innerText = "...";

    const wrapper = document.createElement("div");
    wrapper.className = "flex justify-start";
    wrapper.appendChild(dots);

    chatBox.appendChild(wrapper);
    chatBox.scrollTop = chatBox.scrollHeight;

    return wrapper;
}

// Clear Chat
document.getElementById("clear-chat").addEventListener("click", function() {
    const chatBox = document.getElementById("chat-box");
    chatBox.innerHTML = "";
});
