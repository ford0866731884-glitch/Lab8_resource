import fs from "fs";
import path from "path";


export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
  // TODO 1
  try {
    const fileText = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(fileText) as DbShape;
  }
  catch (err) {
    
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    fs.writeFileSync(dbPath, JSON.stringify({ books: [] }, null, 2));
  }
  
  return { books: [] };   
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  // TODO 2
  const dbString = JSON.stringify(db, null, 2);
  fs.writeFileSync(dbPath, dbString, "utf-8");
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
  const db = readDb();
  return readDb().books; // TODO 3
}

export function addBook(bookName: string): Book {
  // TODO 4:
  // - read db
  const db = readDb();
  // - find max bookNo
  const maxBookNo = db.books.reduce((max, book) => Math.max(max, book.bookNo), 0);
  // - create newBook { bookNo: max+1, bookName }
  const newBook: Book = { bookNo: maxBookNo + 1, bookName };
  // - push, write db
  db.books.push(newBook);
  writeDb(db);
  // - return newBook
  return newBook; // TODO 4
}

export function deleteBook(bookNo: number): boolean {
  const db = readDb();
  const initialLength = db.books.length;
  db.books = db.books.filter(book => book.bookNo !== bookNo);
  if (db.books.length < initialLength) {
    writeDb(db);
    return true;
  }
  return false;
}