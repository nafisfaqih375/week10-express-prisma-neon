const bookForm = document.querySelector("#bookForm");
const bookIdInput = document.querySelector("#bookId");
const titleInput = document.querySelector("#titleInput");
const authorInput = document.querySelector("#authorInput");
const submitBtn = document.querySelector("#submitBtn");
const cancelBtn = document.querySelector("#cancelBtn");
const statusMsg = document.querySelector("#statusMsg");
const bookList = document.querySelector("#bookList");

async function loadBooks() {
  const res = await fetch("/api/books");
  const books = await res.json();
  renderBooks(books);
}

function renderBooks(books) {
  bookList.replaceChildren();

  if (books.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = "Belum ada data buku.";
    tr.appendChild(td);
    bookList.appendChild(tr);
    return;
  }

  for (const book of books) {
    const tr = document.createElement("tr");

    const tdId = document.createElement("td");
    tdId.textContent = book.id;

    const tdTitle = document.createElement("td");
    tdTitle.textContent = book.title;

    const tdAuthor = document.createElement("td");
    tdAuthor.textContent = book.author;

    const tdAction = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => startEdit(book));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Hapus";
    deleteBtn.addEventListener("click", () => deleteBook(book.id));

    tdAction.append(editBtn, deleteBtn);
    tr.append(tdId, tdTitle, tdAuthor, tdAction);
    bookList.appendChild(tr);
  }
}

function startEdit(book) {
  bookIdInput.value = book.id;
  titleInput.value = book.title;
  authorInput.value = book.author;
  submitBtn.textContent = "Simpan Perubahan";
  cancelBtn.hidden = false;
}

function resetForm() {
  bookForm.reset();
  bookIdInput.value = "";
  submitBtn.textContent = "Tambah";
  cancelBtn.hidden = true;
}

async function deleteBook(id) {
  const res = await fetch(`/api/books/${id}`, { method: "DELETE" });
  if (res.ok) {
    statusMsg.textContent = "Buku berhasil dihapus (DELETE).";
    loadBooks();
  }
}

cancelBtn.addEventListener("click", resetForm);

bookForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = bookIdInput.value;
  const payload = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim()
  };

  if (id) {
    const res = await fetch(`/api/books/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      statusMsg.textContent = "Buku berhasil diperbarui (PUT).";
      resetForm();
      loadBooks();
    }
  } else {
    const res = await fetch("/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      statusMsg.textContent = "Buku berhasil ditambahkan (POST).";
      resetForm();
      loadBooks();
    }
  }
});

loadBooks();
