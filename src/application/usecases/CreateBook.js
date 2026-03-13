import Book from "../../domain/entities/Book.js";

export default class CreateBook {
  constructor(BookRepository) {
    this.BookRepository = BookRepository;
  }

  async execute({ title, price }) {
    const book = new Book({ title, price });
    return await this.BookRepository.save(book);
  }
}