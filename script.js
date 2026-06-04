// menangkap elemen

const form = document.getElementById("messageForm");
const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");
const messageList = document.getElementById("messageList");

// event submit

form.addEventListener("submit", function (event) {
  // mencegah refresh
  event.preventDefault();

  // simpan value ke variabel

  const nama = nameInput.value;
  const pesan = messageInput.value;

  // membuat elemen baru

  const li = document.createElement("li");

  li.classList.add("list-group-item");

  li.innerHTML = `
        <div class="message-name">${nama}</div>
        <div>${pesan}</div>
    `;

  // render ke list

  messageList.appendChild(li);

  // kosongkan input

  nameInput.value = "";
  messageInput.value = "";
});
