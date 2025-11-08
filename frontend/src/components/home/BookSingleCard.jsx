import { Link } from 'react-router-dom';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle, BiShow } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import { useState } from 'react';
import BookModal from './BookModal';

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className='group relative bg-white border-2 border-gray-200 rounded-xl px-6 py-5 transition-all duration-300 hover:border-blue-400 hover:shadow-2xl overflow-hidden'>
        {/* Effet de fond dégradé au hover */}
        <div className='absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
        
        {/* Badge année de publication */}
        <div className='absolute top-4 right-4 z-10'>
          <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-red-400 to-pink-500 text-white shadow-md'>
            {book.publishYear}
          </span>
        </div>

        {/* Contenu de la carte */}
        <div className='relative z-10'>
          {/* ID du livre (optionnel - peut être masqué) */}
          <p className='text-xs text-gray-400 mb-3 font-mono truncate'>
            #{book._id.slice(-8)}
          </p>
          
          {/* Titre du livre */}
          <div className='flex items-start gap-3 mb-4'>
            <div className='flex-shrink-0 mt-1'>
              <PiBookOpenTextLight className='text-blue-500 text-3xl' />
            </div>
            <div className='flex-1 min-w-0'>
              <h2 className='text-xl font-bold text-gray-800 mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors'>
                {book.title}
              </h2>
            </div>
          </div>
          
          {/* Auteur */}
          <div className='flex items-center gap-3 mb-6'>
            <BiUserCircle className='text-purple-500 text-2xl flex-shrink-0' />
            <p className='text-gray-600 font-medium truncate'>{book.author}</p>
          </div>

          {/* Séparateur */}
          <div className='h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-4'></div>
          
          {/* Actions */}
          <div className='flex items-center justify-between gap-2'>
            <button
              onClick={() => setShowModal(true)}
              className='flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 hover:scale-110 transition-all duration-200 shadow-sm hover:shadow-md'
              title='Aperçu rapide'
            >
              <BiShow className='text-xl' />
            </button>
            
            <Link 
              to={`/books/details/${book._id}`}
              className='flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 hover:scale-110 transition-all duration-200 shadow-sm hover:shadow-md'
              title='Détails'
            >
              <BsInfoCircle className='text-lg' />
            </Link>
            
            <Link 
              to={`/books/edit/${book._id}`}
              className='flex items-center justify-center w-10 h-10 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 hover:scale-110 transition-all duration-200 shadow-sm hover:shadow-md'
              title='Modifier'
            >
              <AiOutlineEdit className='text-lg' />
            </Link>
            
            <Link 
              to={`/books/delete/${book._id}`}
              className='flex items-center justify-center w-10 h-10 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 hover:scale-110 transition-all duration-200 shadow-sm hover:shadow-md'
              title='Supprimer'
            >
              <MdOutlineDelete className='text-lg' />
            </Link>
          </div>
        </div>

        {/* Effet de brillance au hover */}
        <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'>
          <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/40 via-transparent to-transparent'></div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <BookModal book={book} onClose={() => setShowModal(false)} />
      )}
    </>
  );
};

export default BookSingleCard;