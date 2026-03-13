export default class InMemoryBookRepository {
  constructor() {
    this.books = [];
    this.nextId = 1; // contador para IDs
  }

  async save(book) {
    if (!book.id) {
      book.id = this.nextId++;
      this.books.push(book);
    } else {
      const index = this.books.findIndex(p => p.id === book.id);
      if (index >= 0) {
        this.books[index] = book;
      } else {
        this.books.push(book);
      }
    }
    return book;
  }

  async findAll() {
    return this.books;
  }
}