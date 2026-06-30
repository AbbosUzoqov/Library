import React, { useState, useEffect } from 'react';
import { Plus, Search, BookOpen } from 'lucide-react';
import { bookService } from './services/api';
import BookCard from './components/BookCard';
import BookForm from './components/BookForm';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await bookService.getAllBooks();
      setBooks(data);
    } catch (err) {
      console.error('Ошибка загрузки:', err);
      setError('Ошибка загрузки книг');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      setError(null);
      await bookService.addBook(bookData);
      await loadBooks();
      setShowForm(false);
    } catch (err) {
      console.error('Ошибка добавления:', err);
      setError('Ошибка добавления книги');
    }
  };

  const handleUpdateBook = async (bookData) => {
    try {
      setError(null);
      await bookService.updateBook(editingBook.id, bookData);
      await loadBooks();
      setShowForm(false);
      setEditingBook(null);
    } catch (err) {
      console.error('Ошибка обновления:', err);
      setError('Ошибка обновления книги');
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить эту книгу?')) {
      try {
        setError(null);
        await bookService.deleteBook(id);
        await loadBooks();
      } catch (err) {
        console.error('Ошибка удаления:', err);
        setError('Ошибка удаления книги');
      }
    }
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-3">
              <BookOpen className="text-white" size={32} />
              <h1 className="text-3xl font-bold text-white">Моя Библиотека</h1>
            </div>
            <div className="flex items-center space-x-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Поиск книг..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <button
                onClick={() => {
                  setEditingBook(null);
                  setShowForm(true);
                }}
                className="bg-white text-purple-600 px-4 py-2 rounded-lg flex items-center space-x-2 hover:shadow-lg transition-all duration-300"
              >
                <Plus size={20} />
                <span>Добавить</span>
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            ❌ {error}
            <button 
              onClick={loadBooks}
              className="ml-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Повторить
            </button>
          </div>
        )}

        {/* Book Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
          </div>
        ) : filteredBooks.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 text-center">
            <p className="text-white text-xl">📚 Книг не найдено</p>
            <p className="text-white/70 mt-2">Добавьте первую книгу в вашу библиотеку!</p>
            <button
              onClick={() => {
                setEditingBook(null);
                setShowForm(true);
              }}
              className="mt-4 bg-white text-purple-600 px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300"
            >
              Добавить книгу
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onEdit={(book) => {
                  setEditingBook(book);
                  setShowForm(true);
                }}
                onDelete={handleDeleteBook}
              />
            ))}
          </div>
        )}

        {/* Book Form Modal */}
        {showForm && (
          <BookForm
            book={editingBook}
            onSave={editingBook ? handleUpdateBook : handleAddBook}
            onCancel={() => {
              setShowForm(false);
              setEditingBook(null);
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;