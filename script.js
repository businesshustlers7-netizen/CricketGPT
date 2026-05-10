const webhookURL = "https://hook.eu2.make.com/28r2vitrnlaxd97ewm5wdd8jen74k7r1";

async function sendMessage() {

    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const message = input.value;

    if (message.trim() === "") return;

    // User Message
    chatBox.innerHTML += `
    <div class="user-message">${message}</div>
  `;

    input.value = "";

    // Typing message
    chatBox.innerHTML += `
    <div class="bot-message" id="typing">
      Typing...
    </div>
  `;

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch(webhookURL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.text();

        document.getElementById("typing").remove();

        // Bot Response
        chatBox.innerHTML += `
      <div class="bot-message">
        ${data}
      </div>
    `;

        chatBox.scrollTop = chatBox.scrollHeight;

    } catch (error) {

        document.getElementById("typing").remove();

        chatBox.innerHTML += `
      <div class="bot-message">
        Error connecting to AI.
      </div>
    `;
    }
}