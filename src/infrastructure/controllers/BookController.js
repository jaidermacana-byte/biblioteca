export default class BookController {
    constructor({ createBook, getAllBooks }) {
        this.createBook = createBook;
        this.getAllBooks = getAllBooks;

    }

    async create(req, res) {
        try {

            const book = await this.createBook.execute(req.body);
            res.status(201).json(book);
        } catch (err) {
            res.status(400).json({ error: err.message });

        }

    }

    async getAll( req, res) {
        try {
            const books = await this.getAllBooks.execute();
            res.status(200).json(books);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }


}