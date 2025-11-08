import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import { AiOutlineEdit } from 'react-icons/ai';
import { MdOutlineDelete } from 'react-icons/md';

const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5555/books/${id}`)
      .then((response) => {
        setBook(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [id]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center'>
        <div className='text-center'>
          <Spinner />
          <p className='mt-4 text-gray-600 font-medium'>Chargement des détails du livre...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-8'>
      <div className='max-w-5xl mx-auto'>
        {/* En-tête */}
        <div className='mb-8'>
          <BackButton />
          <div className='mt-6 flex items-center justify-between'>
            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl shadow-lg'>
                📖
              </div>
              <div>
                <h1 className='text-4xl font-bold text-gray-900'>Détails du livre</h1>
                <p className='text-gray-500 mt-1'>Informations complètes</p>
              </div>
            </div>
            
            {/* Actions rapides */}
            <div className='flex gap-3'>
              <button
                onClick={() => navigate(`/books/edit/${id}`)}
                className='flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 font-semibold rounded-lg hover:bg-amber-200 transition-all duration-200 shadow-sm hover:shadow-md'
              >
                <AiOutlineEdit className='text-xl' />
                <span className='hidden sm:inline'>Modifier</span>
              </button>
              <button
                onClick={() => navigate(`/books/delete/${id}`)}
                className='flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 font-semibold rounded-lg hover:bg-red-200 transition-all duration-200 shadow-sm hover:shadow-md'
              >
                <MdOutlineDelete className='text-xl' />
                <span className='hidden sm:inline'>Supprimer</span>
              </button>
            </div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className='bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100'>
          {/* Barre décorative */}
          <div className='h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600'></div>
          
          <div className='p-8 md:p-10'>
            {/* Section principale */}
            <div className='mb-8'>
              {/* Badge année */}
              <div className='inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-blue-700 font-bold text-lg mb-6 shadow-sm'>
                📅 {book.publishYear}
              </div>

              {/* Titre */}
              <h2 className='text-4xl font-bold text-gray-900 mb-4 leading-tight'>
                {book.title}
              </h2>

              {/* Auteur */}
              <div className='flex items-center gap-3 mb-6'>
                <div className='w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center'>
                  <span className='text-xl'>👤</span>
                </div>
                <div>
                  <p className='text-sm text-gray-500 font-medium'>Auteur</p>
                  <p className='text-xl font-semibold text-gray-800'>{book.author}</p>
                </div>
              </div>
            </div>

            {/* Séparateur */}
            <div className='h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8'></div>

            {/* Informations détaillées */}
            <div className='grid md:grid-cols-2 gap-6'>
              {/* ID du livre */}
              <div className='bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200'>
                <div className='flex items-start gap-4'>
                  <div className='flex-shrink-0 w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm'>
                    <span className='text-2xl'>🔖</span>
                  </div>
                  <div className='flex-1 min-w-0'>
                    <p className='text-sm text-gray-500 font-semibold mb-2 uppercase tracking-wide'>
                      Identifiant
                    </p>
                    <p className='text-sm font-mono text-gray-700 break-all bg-white px-3 py-2 rounded-lg'>
                      {book._id}
                    </p>
                  </div>
                </div>
              </div>

              {/* Année de publication */}
              <div className='bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200'>
                <div className='flex items-start gap-4'>
                  <div className='flex-shrink-0 w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm'>
                    <span className='text-2xl'>📆</span>
                  </div>
                  <div className='flex-1'>
                    <p className='text-sm text-gray-500 font-semibold mb-2 uppercase tracking-wide'>
                      Année de publication
                    </p>
                    <p className='text-2xl font-bold text-blue-700'>
                      {book.publishYear}
                    </p>
                  </div>
                </div>
              </div>

              {/* Date de création */}
              <div className='bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200'>
                <div className='flex items-start gap-4'>
                  <div className='flex-shrink-0 w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm'>
                    <span className='text-2xl'>✨</span>
                  </div>
                  <div className='flex-1'>
                    <p className='text-sm text-gray-500 font-semibold mb-2 uppercase tracking-wide'>
                      Date de création
                    </p>
                    <p className='text-base font-semibold text-gray-800'>
                      {book.createdAt ? formatDate(book.createdAt) : 'Non disponible'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dernière mise à jour */}
              <div className='bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200'>
                <div className='flex items-start gap-4'>
                  <div className='flex-shrink-0 w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm'>
                    <span className='text-2xl'>🔄</span>
                  </div>
                  <div className='flex-1'>
                    <p className='text-sm text-gray-500 font-semibold mb-2 uppercase tracking-wide'>
                      Dernière modification
                    </p>
                    <p className='text-base font-semibold text-gray-800'>
                      {book.updatedAt ? formatDate(book.updatedAt) : 'Non disponible'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section additionnelle (optionnelle) */}
            <div className='mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200'>
              <div className='flex items-start gap-4'>
                <span className='text-3xl'>📝</span>
                <div>
                  <h3 className='font-bold text-gray-900 mb-2 text-lg'>
                    À propos de ce livre
                  </h3>
                  <p className='text-gray-700 leading-relaxed'>
                    "{book.title}" par {book.author} a été publié en {book.publishYear}. 
                    Ce livre fait partie de votre collection personnelle et peut être modifié 
                    ou supprimé à tout moment.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions en bas */}
            <div className='mt-8 flex flex-col sm:flex-row gap-4'>
              <button
                onClick={() => navigate('/')}
                className='flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200'
              >
                ← Retour à la liste
              </button>
              <button
                onClick={() => navigate(`/books/edit/${id}`)}
                className='flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl'
              >
                ✏️ Modifier ce livre
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowBook;