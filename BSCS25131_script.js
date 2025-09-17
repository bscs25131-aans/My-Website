window.onload = function() {
  if (document.title === "Home Page") {
    alert("Welcome to my Website!");
  }

  // Auto set footer year
  let footerYear = document.getElementById("footer-year");
  if (footerYear) {
    let year = new Date().getFullYear();
    footerYear.textContent = "© " + year + " My Website";
  }
};
// Availability for 6 headphones
const headphoneStock = {
  1: "In Stock",
  2: "Out of Stock",
  3: "In Stock",
  4: "In Stock",
  5: "Out of Stock",
  6: "In Stock"
};

function checkAvailability(id) {
  let statusElement = document.getElementById("status" + id);
  statusElement.textContent = "Availability: " + headphoneStock[id];
}
// Chatbot Functions
function sendMessage() {
  let input = document.getElementById("user-input").value.toLowerCase();
  let chatLog = document.getElementById("chat-log");

  if (input.trim() === "") return;

  // Show user message
  let userMsg = document.createElement("p");
  userMsg.textContent = "You: " + input;
  userMsg.classList.add("user");
  chatLog.appendChild(userMsg);

  // Bot response
  let botMsg = document.createElement("p");
  botMsg.textContent = "Bot: " + getBotResponse(input);
  botMsg.classList.add("bot");
  chatLog.appendChild(botMsg);

  // Clear input
  document.getElementById("user-input").value = "";

  // Auto scroll
  chatLog.scrollTop = chatLog.scrollHeight;
}

function getBotResponse(input) {
  if (input.includes("hello") || input.includes("hi")) {
    return "Hello! How can I help you today?";
  } else if (input.includes("product")) {
    return "We have laptops, phones, and headphones available.";
  } else if (input.includes("contact")) {
    return "You can reach us via the Contact Page form.";
  } else if (input.includes("bye")) {
    return "Goodbye! Have a nice day.";
  } else {
    return "Sorry, I didn't understand that. Can you rephrase?";
  }
}
