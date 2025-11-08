import { Link } from 'react-router-dom';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import BookSingleCard from './BookSingleCard';

const BooksCard = ({ books }) => {
  return (
    <div className='container mx-auto px-4 py-8'>
      {/* En-tête avec compteur */}
      <div className='mb-8 flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <PiBookOpenTextLight className='text-4xl text-blue-600' />
          <div>
            <h2 className='text-2xl font-bold text-gray-800'>Collection de Livres</h2>
            <p className='text-sm text-gray-500'>{books.length} livre{books.length > 1 ? 's' : ''} disponible{books.length > 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>

      {/* Grille de livres avec animations */}
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {books.map((item, index) => (
          <div
            key={item._id}
            className='group relative transform transition-all duration-300 hover:scale-105 hover:z-10'
            style={{
              animationDelay: `${index * 50}ms`,
              animation: 'slideUp 0.6s ease-out forwards',
              opacity: 0
            }}
          >
            {/* Effet d'ombre au hover */}
            <div className='absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-0 group-hover:opacity-25 transition duration-300'></div>
            
            {/* Carte du livre */}
            <div className='relative'>
              <BookSingleCard book={item} />
            </div>
          </div>
        ))}
      </div>
      
      {/* État vide */}
      {books.length === 0 && (
        <div className='flex flex-col items-center justify-center py-24 px-4'>
          <div className='relative'>
            <div className='absolute inset-0 bg-blue-100 rounded-full blur-3xl opacity-30'></div>
            <PiBookOpenTextLight className='relative text-8xl text-blue-400 mb-6' />
          </div>
          <h3 className='text-2xl font-bold text-gray-700 mb-2'>Aucun livre disponible</h3>
          <p className='text-gray-500 mb-6 text-center max-w-md'>
            Votre bibliothèque est vide pour le moment. Commencez par ajouter votre premier livre pour démarrer votre collection.
          </p>
          <Link 
            to='/books/create'
            className='inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl'
          >
            <AiOutlineEdit className='text-xl' />
            Ajouter un livre
          </Link>
        </div>
      )}
      
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default BooksCard;