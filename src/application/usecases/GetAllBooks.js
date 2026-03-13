export default class GetAllBooks{
    constructor(BookRepository){
    this.BookRepository = BookRepository;
 }

async execute(){
    return await this.BookRepository.findAll();
 }

}