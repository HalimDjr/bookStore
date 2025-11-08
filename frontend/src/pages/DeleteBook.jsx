import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const [bookData, setBookData] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [confirmText, setConfirmText] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  // Charger les informations du livre
  useEffect(() => {
    setInitialLoading(true);
    axios.get(`http://localhost:5555/books/${id}`)
      .then((response) => {
        setBookData(response.data);
        setInitialLoading(false);
      })
      .catch((error) => {
        setInitialLoading(false);
        enqueueSnackbar('Erreur lors du chargement du livre', { variant: 'error' });
        console.error(error);
      });
  }, [id, enqueueSnackbar]);

  const handleDeleteBook = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:5555/books/${id}`)
      .then(() => {
        setLoading(false);
        enqueueSnackbar('Livre supprimé avec succès ! 🗑️', { variant: 'success' });
        navigate('/');
      })
      .catch((error) => {
        setLoading(false);
        enqueueSnackbar('Erreur lors de la suppression du livre', { variant: 'error' });
        console.error(error);
      });
  };

  if (initialLoading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center'>
        <div className='text-center'>
          <Spinner />
          <p className='mt-4 text-gray-600 font-medium'>Chargement des données du livre...</p>
        </div>
      </div>
    );
  }

  const isConfirmValid = confirmText.toLowerCase() === 'supprimer';

  return (
    <div className='min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 p-4 md:p-8'>
      <div className='max-w-3xl mx-auto'>
        {/* En-tête */}
        <div className='mb-8'>
          <BackButton />
          <div className='mt-6 flex items-center gap-4'>
            <div className='w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-red-700 flex items-center justify-center text-white text-2xl shadow-lg'>
              🗑️
            </div>
            <div>
              <h1 className='text-4xl font-bold text-gray-900'>Supprimer le livre</h1>
              <p className='text-gray-500 mt-1'>Cette action est irréversible</p>
            </div>
          </div>
        </div>

        {/* Carte de confirmation */}
        <div className='bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-red-200'>
          {/* Barre d'avertissement */}
          <div className='h-2 bg-gradient-to-r from-red-500 via-red-600 to-red-700'></div>
          
          <div className='p-8 md:p-10'>
            {loading ? (
              <div className='flex flex-col items-center justify-center py-12'>
                <Spinner />
                <p className='mt-4 text-gray-600 font-medium'>Suppression en cours...</p>
              </div>
            ) : (
              <div className='space-y-6'>
                {/* Message d'avertissement principal */}
                <div className='bg-red-50 border-2 border-red-300 rounded-xl p-6'>
                  <div className='flex items-start gap-4'>
                    <div className='flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center'>
                      <span className='text-3xl'>⚠️</span>
                    </div>
                    <div className='flex-1'>
                      <h3 className='text-xl font-bold text-red-900 mb-2'>
                        Attention : Action irréversible
                      </h3>
                      <p className='text-red-800 leading-relaxed'>
                        Vous êtes sur le point de supprimer définitivement ce livre de votre collection. 
                        Cette action ne peut pas être annulée.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Informations du livre */}
                {bookData && (
                  <div className='bg-gray-50 rounded-xl p-6 border border-gray-200'>
                    <h4 className='text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wide'>
                      Livre à supprimer
                    </h4>
                    <div className='space-y-3'>
                      <div className='flex items-start gap-3'>
                        <span className='text-gray-400 font-medium min-w-[100px]'>Titre :</span>
                        <span className='font-semibold text-gray-900'>{bookData.title}</span>
                      </div>
                      <div className='flex items-start gap-3'>
                        <span className='text-gray-400 font-medium min-w-[100px]'>Auteur :</span>
                        <span className='font-semibold text-gray-900'>{bookData.author}</span>
                      </div>
                      <div className='flex items-start gap-3'>
                        <span className='text-gray-400 font-medium min-w-[100px]'>Année :</span>
                        <span className='font-semibold text-gray-900'>{bookData.publishYear}</span>
                      </div>
                      <div className='flex items-start gap-3'>
                        <span className='text-gray-400 font-medium min-w-[100px]'>ID :</span>
                        <span className='font-mono text-sm text-gray-600'>{bookData._id}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Confirmation par texte */}
                <div className='space-y-3'>
                  <label className='block'>
                    <span className='text-sm font-semibold text-gray-700 mb-2 block'>
                      Pour confirmer, tapez <span className='text-red-600 font-bold'>SUPPRIMER</span> ci-dessous :
                    </span>
                    <input
                      type='text'
                      value={confirmText}
                      onChange={(e) => setConfirmText(e.target.value)}
                      className='w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-100 transition-all duration-200'
                      placeholder='Tapez SUPPRIMER'
                    />
                  </label>
                  {confirmText && !isConfirmValid && (
                    <p className='text-sm text-red-600 flex items-center gap-1'>
                      <span>⚠️</span> Le texte ne correspond pas
                    </p>
                  )}
                  {isConfirmValid && (
                    <p className='text-sm text-green-600 flex items-center gap-1'>
                      <span>✓</span> Confirmation validée
                    </p>
                  )}
                </div>

                {/* Liste des conséquences */}
                <div className='bg-amber-50 border border-amber-200 rounded-xl p-5'>
                  <h4 className='font-semibold text-amber-900 mb-3 flex items-center gap-2'>
                    <span>📋</span> Ce qui sera perdu :
                  </h4>
                  <ul className='space-y-2 text-sm text-amber-800'>
                    <li className='flex items-center gap-2'>
                      <span className='text-amber-600'>•</span>
                      Toutes les informations du livre
                    </li>
                    <li className='flex items-center gap-2'>
                      <span className='text-amber-600'>•</span>
                      L'historique associé à ce livre
                    </li>
                    <li className='flex items-center gap-2'>
                      <span className='text-amber-600'>•</span>
                      Les métadonnées et références
                    </li>
                  </ul>
                </div>

                {/* Boutons d'action */}
                <div className='flex flex-col sm:flex-row gap-4 pt-4'>
                  <button
                    onClick={() => navigate('/')}
                    className='flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200'
                  >
                    ← Non, retour en arrière
                  </button>
                  <button
                    onClick={handleDeleteBook}
                    disabled={!isConfirmValid}
                    className={`flex-1 px-6 py-3 font-semibold rounded-lg transition-all duration-200 ${
                      isConfirmValid
                        ? 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 shadow-lg hover:shadow-xl transform hover:scale-105'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    🗑️ Oui, supprimer définitivement
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Note en bas */}
        <div className='mt-6 text-center'>
          <p className='text-sm text-gray-500'>
            💡 Astuce : Vous pouvez également archiver ce livre au lieu de le supprimer
          </p>
        </div>
      </div>
    </div>
  );
};

export default DeleteBook;