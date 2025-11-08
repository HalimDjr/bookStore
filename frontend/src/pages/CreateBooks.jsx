import React, { useState } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const CreateBooks = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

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

  const handleSaveBook = () => {
    // Valider avant d'envoyer
    if (!validateForm()) {
      enqueueSnackbar('Veuillez corriger les erreurs du formulaire', { variant: 'warning' });
      return;
    }

    const data = {
      title: title.trim(),
      author: author.trim(),
      publishYear: parseInt(publishYear),
    };
    
    setLoading(true);
    axios
      .post('http://localhost:5555/books', data)
      .then(() => {
        setLoading(false);
        enqueueSnackbar('Livre créé avec succès ! 📚', { variant: 'success' });
        navigate('/');
      })
      .catch((error) => {
        setLoading(false);
        enqueueSnackbar('Erreur lors de la création du livre', { variant: 'error' });
        console.error(error);
      });
  };

  // Réinitialiser l'erreur lors de la modification
  const handleInputChange = (field, value, setter) => {
    setter(value);
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-8'>
      <div className='max-w-4xl mx-auto'>
        {/* En-tête */}
        <div className='mb-8'>
          <BackButton />
          <div className='mt-6 flex items-center gap-4'>
            <div className='w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl shadow-lg'>
              📖
            </div>
            <div>
              <h1 className='text-4xl font-bold text-gray-900'>Créer un nouveau livre</h1>
              <p className='text-gray-500 mt-1'>Ajoutez un nouveau livre à votre collection</p>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <div className='bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100'>
          {/* Barre de progression décorative */}
          <div className='h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600'></div>
          
          <div className='p-8 md:p-10'>
            {loading ? (
              <div className='flex flex-col items-center justify-center py-12'>
                <Spinner />
                <p className='mt-4 text-gray-600 font-medium'>Création du livre en cours...</p>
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
                  </div>
                  {errors.publishYear && (
                    <p className='mt-2 text-sm text-red-600 flex items-center gap-1'>
                      <span>⚠️</span> {errors.publishYear}
                    </p>
                  )}
                </div>

                {/* Info box */}
                <div className='bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3'>
                  <span className='text-2xl'>💡</span>
                  <div>
                    <h4 className='font-semibold text-blue-900 mb-1'>Conseil</h4>
                    <p className='text-sm text-blue-700'>
                      Assurez-vous que toutes les informations sont correctes avant de sauvegarder. 
                      Vous pourrez toujours modifier le livre plus tard.
                    </p>
                  </div>
                </div>

                {/* Boutons d'action */}
                <div className='flex flex-col sm:flex-row gap-4 pt-6'>
                  <button
                    onClick={() => navigate('/')}
                    className='flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200'
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleSaveBook}
                    className='flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105'
                  >
                    💾 Enregistrer le livre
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
    </div>
  );
};

export default CreateBooks;