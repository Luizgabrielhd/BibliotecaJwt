import Book from "../models/Book";
import Loan from "../models/Loan";

const createBook = async (data) => {
    const { titulo, autor, categoria, ano, quantidadeTotal } = data;

    if (!titulo || !autor || quantidadeTotal === undefined) {
        const error = new Error("Título, autor e quantidadeTotal são obrigatórios");
        error.statusCode = 400;
        throw error;
    }

    if (quantidadeTotal <= 0) {
        const error = new Error("quantidade precisa ser maior que zero");
        ErrorEvent.statusCode = 400;
        throw error;
    }
    const book = await Book.create({
        titulo,
        autor,
        categoria,
        ano,
        quantidadeTotal,
        quantidadeDisponivel: quantidadeTotal,
        ativo: true,
    });
    return book;
};
const getAllBooks = async () => {
    return Book.find().sort({ createAt: -1 });
}
const getBookById = async (id) => {
    const book = await Book.findById(id);
    if (!book) {
        const error = new Error("Livro não encontrado");
        error.statusCode = 404;
        throw error;
    }

    return book;

};
const searchBooksByTitle = async(title) => {
    return Book.find({
        titulo: { $regex: title, $options: "i"},
    }).sort({titulo: 1});
}
const getBooksByCategory = async(category) => {
    return Book.find({
        categoria: { $regex:  `^${category}$`, $options: "i"},
    }).sort({ titulo: 1});
}
const getAvailableBooks = async () =>{
    return Book.find({
        ativo: true,
        quantidadeDisponivel: { $gt: 0},
    }).sort({titulo: 1});
}
const updateBook = async (id, data) => {
    const book = await Book.findById(id);
    if (!book) {
        const error = new Error("Livro não encontrado");
        error.statusCode = 404;
        throw error;
      }
      if(data.quantidadeTotal !== undefined){
        if(data.quantidadeTotal <= 0){
            const error = new Error("quantidadeTotal precisa ser maior que zero");
            error.statusCode = 400;
            throw error;
        }
      }
    


}

export default {
    createBook,
    getAllBooks,
    getBookById,
    searchBooksByTitle,
    getBooksByCategory,
    getAvailableBooks,
    updateBook,
    deactivateBook,
    activateBook,
};