import React from 'react';
import { BookOpen, CheckCircle, XCircle, Edit, Trash2 } from 'lucide-react';

const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-1">{book.title}</h3>
            <p className="text-gray-600 text-sm">Автор: {book.author}</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(book)}
              className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Edit size={18} />
            </button>
            <button
              onClick={() => onDelete(book.id)}  
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
        
        <div className="mt-4 flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <BookOpen size={16} className="text-gray-500" />
            <span className="text-sm text-gray-600">{book.pages} стр.</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-sm text-gray-600">{book.year} г.</span>
          </div>
          <div className="flex items-center space-x-1">
            {book.is_read ? (
              <CheckCircle size={16} className="text-green-500" />
            ) : (
              <XCircle size={16} className="text-red-500" />
            )}
            <span className={`text-sm ${book.is_read ? 'text-green-600' : 'text-red-600'}`}>
              {book.is_read ? 'Прочитана' : 'Не прочитана'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;