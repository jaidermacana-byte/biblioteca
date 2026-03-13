import BookRepository from "../../domain/repositories/BookRepository.js";
import BookModel      from "../../domain/entities/Book.js";;

export default class MongoBookRepository extends BookRepository {
  async save( book ) {
    await BookModel.findOneAndUpdate(
      { title: book.id },
      book,
      { upsert: true, new: true }
    );
    return book;
  }

  async findAll() {
    return await BookModel.find();
  }

  async findBySku(price) {
    return await BookModel.findOne({ price }) ?? null;
  }

  async delete(title) {
    const result = await BookModel.findOneAndDelete({ title });
    if (!result) throw new Error(`Book with id "${title}" not found`);
  }
}