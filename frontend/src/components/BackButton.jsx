import { Link } from 'react-router-dom';
import { BsArrowLeft } from 'react-icons/bs';

const BackButton = ({ destination = '/' }) => {
  return (
    <div className='flex'>
      <Link
        to={destination}
        className='group inline-flex items-center gap-2 px-5 py-3 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 shadow-sm hover:shadow-md'
      >
        <BsArrowLeft className='text-xl group-hover:-translate-x-1 transition-transform duration-200' />
        <span className='hidden sm:inline'>Retour</span>
      </Link>
    </div>
  );
};

export default BackButton;