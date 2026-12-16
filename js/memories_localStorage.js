
const defaultMessages = [
    { name: "Sara", message: "I love Totally Spies! Clover was always my favorite." },
    { name: "Omar", message: "Waiting for Ben 10 on Cartoon Network after school was the best part of my day." },
    { name: "Salma", message: "Spacetoon planet songs are still stuck in my head!" },
    { name: "Ahmed", message: "Watching Detective Conan with my siblings every weekend." }
];


let memories = JSON.parse(localStorage.getItem("memories")) || defaultMessages;

const container = document.getElementById("memories-container");
const form = document.getElementById("memory-form");


function displayMemories() {
    container.innerHTML = "";

    memories.forEach(function(item) {
        const cardHTML = `
            <div class="col-md-6">
                <div class="card memory-card h-100 p-3 shadow-sm border-0">
                    <div class="card-body">
                        <h5 class="card-title fw-bold" style="color: #7209B7;">${item.name}</h5>
                        <p class="card-text mb-0">${item.message}</p>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}


form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const nameInput = document.getElementById("userName").value;
    const messageInput = document.getElementById("userMemory").value;

    
    memories.unshift({
        name: nameInput,
        message: messageInput
    });

    
    localStorage.setItem("memories", JSON.stringify(memories));

    
    displayMemories();
    form.reset();
});


displayMemories();