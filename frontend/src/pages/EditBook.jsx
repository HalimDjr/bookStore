import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const EditBook = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [hasChanges, setHasChanges] = useState(false);
  const [originalData, setOriginalData] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    setInitialLoading(true);
    axios.get(`http://localhost:5555/books/${id}`)
      .then((response) => {
        const data = {
          title: response.data.title,
          author: response.data.author,
          publishYear: response.data.publishYear
        };
        setTitle(data.title);
        setAuthor(data.author);
        setPublishYear(data.publishYear);
        setOriginalData(data);
        setInitialLoading(false);
      })
      .catch((error) => {
        setInitialLoading(false);
        enqueueSnackbar('Erreur lors du chargement du livre', { variant: 'error' });
        console.error(error);
      });
  }, [id, enqueueSnackbar]);

  // Détecter les changements
  useEffect(() => {
    const changed = title !== originalData.title || 
                    author !== originalData.author || 
                    publishYear !== originalData.publishYear;
    setHasChanges(changed);
  }, [title, author, publishYear, originalData]);

  // Validation du formulaire
  const validateForm = () => {
    const newErrors = {};
    
    if (!title.trim()) {
      newErrors.title = 'Le titre est requis';
    } else if (title.length < 2) {
      newErrors.title = 'Le titre doit contenir au moins 2 caractères';
    }
    
    if (!author.trim()) {
      newErrors.author = "L'auteur est requis";
    } else if (author.length < 2) {
      newErrors.author = "Le nom de l'auteur doit contenir au moins 2 caractères";
    }
    
    if (!publishYear) {
      newErrors.publishYear = "L'année de publication est requise";
    } else if (publishYear < 1000 || publishYear > new Date().getFullYear()) {
      newErrors.publishYear = `L'année doit être entre 1000 et ${new Date().getFullYear()}`;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEditBook = () => {
    if (!validateForm()) {
      enqueueSnackbar('Veuillez corriger les erreurs du formulaire', { variant: 'warning' });
      return;
    }

    if (!hasChanges) {
      enqueueSnackbar('Aucune modification détectée', { variant: 'info' });
      return;
    }

    const data = {
      title: title.trim(),
      author: author.trim(),
      publishYear: parseInt(publishYear),
    };
    
    setLoading(true);
    axios
      .put(`http://localhost:5555/books/${id}`, data)
      .then(() => {
        setLoading(false);
        enqueueSnackbar('Livre modifié avec succès ! ✏️', { variant: 'success' });
        navigate('/');
      })
      .catch((error) => {
        setLoading(false);
        enqueueSnackbar('Erreur lors de la modification du livre', { variant: 'error' });
        console.error(error);
      });
  };

  const handleInputChange = (field, value, setter) => {
    setter(value);
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleReset = () => {
    setTitle(originalData.title);
    setAuthor(originalData.author);
    setPublishYear(originalData.publishYear);
    setErrors({});
    enqueueSnackbar('Modifications annulées', { variant: 'info' });
  };

  if (initialLoading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center'>
        <div className='text-center'>
          <Spinner />
          <p className='mt-4 text-gray-600 font-medium'>Chargement des données du livre...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-8'>
      <div className='max-w-4xl mx-auto'>
        {/* En-tête */}
        <div className='mb-8'>
          <BackButton />
          <div className='mt-6 flex items-center gap-4'>
            <div className='w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center text-white text-2xl shadow-lg'>
              ✏️
            </div>
            <div>
              <h1 className='text-4xl font-bold text-gray-900'>Modifier le livre</h1>
              <p className='text-gray-500 mt-1'>Mettez à jour les informations du livre</p>
            </div>
          </div>
        </div>

        {/* Badge de modifications */}
        {hasChanges && (
          <div className='mb-4 bg-amber-50 border-l-4 border-amber-500 p-4 rounded-lg flex items-center gap-3 animate-slideDown'>
            <span className='text-2xl'>⚠️</span>
            <div>
              <p className='font-semibold text-amber-900'>Modifications non sauvegardées</p>
              <p className='text-sm text-amber-700'>N'oubliez pas d'enregistrer vos changements</p>
            </div>
          </div>
        )}

        {/* Formulaire */}
        <div className='bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100'>
          {/* Barre de progression décorative */}
          <div className='h-2 bg-gradient-to-r from-amber-500 via-orange-600 to-red-600'></div>
          
          <div className='p-8 md:p-10'>
            {loading ? (
              <div className='flex flex-col items-center justify-center py-12'>
                <Spinner />
                <p className='mt-4 text-gray-600 font-medium'>Enregistrement des modifications...</p>
              </div>
            ) : (
              <div className='space-y-6'>
                {/* Champ Titre */}
                <div className='group'>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Titre du livre <span className='text-red-500'>*</span>
                  </label>
                  <div className='relative'>
                    <input
                      type='text'
                      value={title}
                      onChange={(e) => handleInputChange('title', e.target.value, setTitle)}
                      className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 ${
                        errors.title 
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-100' 
                          : 'border-gray-300 focus:border-blue-500 focus:ring-blue-100'
                      }`}
                      placeholder='Ex: Le Petit Prince'
                    />
                    {title && !errors.title && (
                      <span className='absolute right-4 top-1/2 -translate-y-1/2 text-green-500 text-xl'>✓</span>
                    )}
                    {title !== originalData.title && (
                      <span className='absolute right-12 top-1/2 -translate-y-1/2 text-amber-500 text-sm font-medium'>
                        Modifié
                      </span>
                    )}
                  </div>
                  {errors.title && (
                    <p className='mt-2 text-sm text-red-600 flex items-center gap-1'>
                      <span>⚠️</span> {errors.title}
                    </p>
                  )}
                </div>

                {/* Champ Auteur */}
                <div className='group'>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Auteur <span className='text-red-500'>*</span>
                  </label>
                  <div className='relative'>
                    <input
                      type='text'
                      value={author}
                      onChange={(e) => handleInputChange('author', e.target.value, setAuthor)}
                      className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 ${
                        errors.author 
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-100' 
                          : 'border-gray-300 focus:border-purple-500 focus:ring-purple-100'
                      }`}
                      placeholder='Ex: Antoine de Saint-Exupéry'
                    />
                    {author && !errors.author && (
                      <span className='absolute right-4 top-1/2 -translate-y-1/2 text-green-500 text-xl'>✓</span>
                    )}
                    {author !== originalData.author && (
                      <span className='absolute right-12 top-1/2 -translate-y-1/2 text-amber-500 text-sm font-medium'>
                        Modifié
                      </span>
                    )}
                  </div>
                  {errors.author && (
                    <p className='mt-2 text-sm text-red-600 flex items-center gap-1'>
                      <span>⚠️</span> {errors.author}
                    </p>
                  )}
                </div>

                {/* Champ Année */}
                <div className='group'>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    Année de publication <span className='text-red-500'>*</span>
                  </label>
                  <div className='relative'>
                    <input
                      type='number'
                      value={publishYear}
                      onChange={(e) => handleInputChange('publishYear', e.target.value, setPublishYear)}
                      className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 ${
                        errors.publishYear 
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-100' 
                          : 'border-gray-300 focus:border-pink-500 focus:ring-pink-100'
                      }`}
                      placeholder='Ex: 1943'
                      min='1000'
                      max={new Date().getFullYear()}
                    />
                    {publishYear && !errors.publishYear && (
                      <span className='absolute right-4 top-1/2 -translate-y-1/2 text-green-500 text-xl'>✓</span>
                    )}
                    {publishYear !== originalData.publishYear && (
                      <span className='absolute right-12 top-1/2 -translate-y-1/2 text-amber-500 text-sm font-medium'>
                        Modifié
                      </span>
                    )}
                  </div>
                  {errors.publishYear && (
                    <p className='mt-2 text-sm text-red-600 flex items-center gap-1'>
                      <span>⚠️</span> {errors.publishYear}
                    </p>
                  )}
                </div>

                {/* Boutons d'action */}
                <div className='flex flex-col sm:flex-row gap-4 pt-6'>
                  <button
                    onClick={() => navigate('/')}
                    className='flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200'
                  >
                    Annuler
                  </button>
                  {hasChanges && (
                    <button
                      onClick={handleReset}
                      className='flex-1 px-6 py-3 border-2 border-amber-300 text-amber-700 font-semibold rounded-lg hover:bg-amber-50 hover:border-amber-400 transition-all duration-200'
                    >
                      🔄 Réinitialiser
                    </button>
                  )}
                  <button
                    onClick={handleEditBook}
                    disabled={!hasChanges}
                    className={`flex-1 px-6 py-3 font-semibold rounded-lg transition-all duration-200 shadow-lg ${
                      hasChanges
                        ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-600 hover:to-orange-700 hover:shadow-xl transform hover:scale-105'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    💾 Enregistrer les modifications
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Indication des champs requis */}
        <p className='text-center text-sm text-gray-500 mt-6'>
          <span className='text-red-500'>*</span> Champs obligatoires
        </p>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default EditBook;