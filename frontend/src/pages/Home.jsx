import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md';
import BooksTable from '../components/home/BooksTable';
import BooksCard from '../components/home/BooksCard';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState('card');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBooks, setFilteredBooks] = useState([]);

  useEffect(() => {
    setLoading(true);
    axios
      .get('http://localhost:5555/books')
      .then((response) => {
        setBooks(response.data.data);
        setFilteredBooks(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  // Filtrer les livres selon la recherche
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredBooks(books);
    } else {
      const filtered = books.filter((book) => 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.publishYear.toString().includes(searchQuery)
      );
      setFilteredBooks(filtered);
    }
  }, [searchQuery, books]);

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'>
      {/* En-tête */}
      <div className='bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
          <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
            {/* Titre et stats */}
            <div className='flex items-center gap-4'>
              <div className='w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl shadow-lg'>
                📚
              </div>
              <div>
                <h1 className='text-3xl md:text-4xl font-bold text-gray-900'>
                  Ma Bibliothèque
                </h1>
                <p className='text-gray-500 mt-1'>
                  {books.length} livre{books.length > 1 ? 's' : ''} dans votre collection
                  {searchQuery && filteredBooks.length !== books.length && (
                    <span className='ml-2 text-blue-600 font-medium'>
                      ({filteredBooks.length} résultat{filteredBooks.length > 1 ? 's' : ''})
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Bouton d'ajout */}
            <Link 
              to='/books/create'
              className='inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105'
            >
              <MdOutlineAddBox className='text-2xl' />
              <span className='hidden sm:inline'>Ajouter un livre</span>
              <span className='sm:hidden'>Ajouter</span>
            </Link>
          </div>

          {/* Barre de recherche et filtres */}
          <div className='mt-6 flex flex-col sm:flex-row gap-4'>
            {/* Recherche */}
            <div className='flex-1 relative'>
              <input
                type='text'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Rechercher par titre, auteur ou année...'
                className='w-full px-5 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200'
              />
              <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl'>
                🔍
              </span>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors'
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sélecteur de vue */}
            <div className='flex gap-2 bg-gray-100 p-1 rounded-xl'>
              <button
                onClick={() => setShowType('card')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  showType === 'card'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className='text-lg'>🎴</span>
                <span className='hidden sm:inline'>Cartes</span>
              </button>
              <button
                onClick={() => setShowType('table')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  showType === 'table'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className='text-lg'>📋</span>
                <span className='hidden sm:inline'>Tableau</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        {loading ? (
          <div className='flex flex-col items-center justify-center py-20'>
            <Spinner />
            <p className='mt-6 text-gray-600 font-medium text-lg'>
              Chargement de votre bibliothèque...
            </p>
          </div>
        ) : filteredBooks.length === 0 && searchQuery ? (
          // Aucun résultat de recherche
          <div className='flex flex-col items-center justify-center py-20'>
            <div className='w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6'>
              <span className='text-5xl'>🔍</span>
            </div>
            <h3 className='text-2xl font-bold text-gray-700 mb-2'>
              Aucun résultat trouvé
            </h3>
            <p className='text-gray-500 mb-6 text-center max-w-md'>
              Aucun livre ne correspond à "<span className='font-semibold text-gray-700'>{searchQuery}</span>". 
              Essayez avec d'autres mots-clés.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className='px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors'
            >
              Réinitialiser la recherche
            </button>
          </div>
        ) : showType === 'table' ? (
          <BooksTable books={filteredBooks} />
        ) : (
          <BooksCard books={filteredBooks} />
        )}
      </div>

      {/* Stats flottantes en bas (optionnel) */}
      {!loading && books.length > 0 && (
        <div className='fixed bottom-6 right-6 bg-white rounded-xl shadow-2xl p-4 border border-gray-200 hidden lg:block'>
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold'>
              {books.length}
            </div>
            <div>
              <p className='text-xs text-gray-500 font-medium'>Total</p>
              <p className='text-sm font-bold text-gray-900'>
                {books.length} livre{books.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;