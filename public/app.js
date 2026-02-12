async function loadBooks(query = "") {
  // TODO 13: fetch("/books") and convert to JSON
  const url = query ? `/books?q=${encodeURIComponent(query)}` : "/books";
  const res = await fetch(url);
  const books = await res.json();
  
  // TODO 14: render books into #book-list
  const el = document.getElementById("book-list");
  el.innerHTML = books.map(b => `
    <div class="book-item">${b.bookNo}.${b.bookName}
    <button onclick="deleteBook(${b.bookNo})" class="btn-delete">Delete</button>
    </div>
    `).join("");
}

function handleSearch(e) {
  e.preventDefault();
  const query = document.getElementById("search-input").value;
  loadBooks(query);
}

async function deleteBook(bookNo) {
  try {
    const res = await fetch(`/books/${bookNo}`, { method: "DELETE" });
    if (res.ok) {
      loadBooks();
    } else {
      alert("ลบไม่สำเร็จ");
    }
  } catch (err) {
    console.error(err);
    alert("เกิดข้อผิดพลาด");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  loadBooks();
  document.getElementById("search-form").addEventListener("submit", handleSearch);
});
