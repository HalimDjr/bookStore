import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md';

const BooksTable = ({ books }) => {
  return (
    <div className='overflow-x-auto rounded-xl shadow-lg bg-white'>
      <table className='w-full'>
        <thead>
          <tr className='bg-gradient-to-r from-blue-600 to-purple-600 text-white'>
            <th className='py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider rounded-tl-xl'>
              No
            </th>
            <th className='py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider'>
              Titre
            </th>
            <th className='py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider max-md:hidden'>
              Auteur
            </th>
            <th className='py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider max-md:hidden'>
              Année
            </th>
            <th className='py-4 px-6 text-center text-sm font-semibold uppercase tracking-wider rounded-tr-xl'>
              Actions
            </th>
          </tr>
        </thead>
        <tbody className='divide-y divide-gray-200'>
          {books.map((book, index) => (
            <tr 
              key={book._id} 
              className='hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 group'
            >
              <td className='py-4 px-6 text-gray-700 font-medium'>
                <span className='inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-sm font-bold group-hover:bg-blue-200 transition-colors'>
                  {index + 1}
                </span>
              </td>
              <td className='py-4 px-6'>
                <div className='flex items-center'>
                  <div className='flex-shrink-0 w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity'></div>
                  <span className='text-gray-900 font-semibold group-hover:text-blue-700 transition-colors'>
                    {book.title}
                  </span>
                </div>
              </td>
              <td className='py-4 px-6 text-gray-600 max-md:hidden'>
                {book.author}
              </td>
              <td className='py-4 px-6 max-md:hidden'>
                <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700 group-hover:bg-gradient-to-r group-hover:from-blue-100 group-hover:to-purple-100 transition-all'>
                  {book.publishYear}
                </span>
              </td>
              <td className='py-4 px-6'>
                <div className='flex justify-center gap-3'>
                  <Link 
                    to={`/books/details/${book._id}`}
                    className='group/btn relative inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 text-green-700 hover:bg-green-500 hover:text-white transition-all duration-200 hover:shadow-lg hover:scale-110'
                    title='Détails'
                  >
                    <BsInfoCircle className='text-xl' />
                    <span className='absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap pointer-events-none'>
                      Détails
                    </span>
                  </Link>
                  <Link 
                    to={`/books/edit/${book._id}`}
                    className='group/btn relative inline-flex items-center justify-center w-10 h-10 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-500 hover:text-white transition-all duration-200 hover:shadow-lg hover:scale-110'
                    title='Modifier'
                  >
                    <AiOutlineEdit className='text-xl' />
                    <span className='absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap pointer-events-none'>
                      Modifier
                    </span>
                  </Link>
                  <Link 
                    to={`/books/delete/${book._id}`}
                    className='group/btn relative inline-flex items-center justify-center w-10 h-10 rounded-lg bg-red-100 text-red-700 hover:bg-red-500 hover:text-white transition-all duration-200 hover:shadow-lg hover:scale-110'
                    title='Supprimer'
                  >
                    <MdOutlineDelete className='text-xl' />
                    <span className='absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap pointer-events-none'>
                      Supprimer
                    </span>
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Message si aucun livre */}
      {books.length === 0 && (
        <div className='py-12 text-center'>
          <div className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4'>
            <MdOutlineAddBox className='text-4xl text-gray-400' />
          </div>
          <p className='text-gray-500 text-lg font-medium mb-2'>Aucun livre dans la liste</p>
          <p className='text-gray-400 text-sm'>Commencez par ajouter votre premier livre</p>
        </div>
      )}
    </div>
  );
};

export default BooksTable;