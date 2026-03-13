import MongoProductRepository from "../repositories/MongoProductRepository.js";
import CreateBook from "../../application/usecases/CreateBook.js";
import GetAllBooks from "../../application/usecases/GetAllBooks.js";
import BookController from "../../infrastructure/controllers/BookController.js";

//1.Repositorio
const repository = new MongoProductRepository();


//2. Use cases
const createBook = new CreateBook(repository);      
const getAllBooks = new GetAllBooks(repository);

//3. Controller
const bookController = new BookController({

    createBook,
    getAllBooks,
});

export{ bookController};


