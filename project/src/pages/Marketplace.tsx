import React, { useState } from 'react';
import { Plus, Search, Filter, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const Marketplace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'browse' | 'create'>('browse');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'Toutes catégories' },
    { value: 'electronics', label: 'Électronique' },
    { value: 'furniture', label: 'Meubles' },
    { value: 'books', label: 'Livres' },
    { value: 'clothing', label: 'Vêtements' },
    { value: 'sports', label: 'Sport' },
    { value: 'other', label: 'Autres' }
  ];

  const mockItems = [
    {
      id: '1',
      title: 'MacBook Pro 13" 2021',
      description: 'Excellent état, utilisé pour les études. Livré avec chargeur et housse.',
      price: 8500,
      category: 'electronics',
      city: 'Rabat',
      images: ['https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=300'],
      user: { name: 'Aminata Diallo', school: 'INSEA' },
      created_at: '2024-01-15T10:00:00Z'
    },
    {
      id: '2',
      title: 'Ensemble de meubles chambre',
      description: 'Lit 2 places, armoire 3 portes, bureau et chaise. Parfait pour étudiant.',
      price: 3200,
      category: 'furniture',
      city: 'Casablanca',
      images: ['https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=300'],
      user: { name: 'Omar Keita', school: 'ENSAM' },
      created_at: '2024-01-15T09:30:00Z'
    },
    {
      id: '3',
      title: 'iPhone 12 Pro',
      description: 'Très bon état, aucun dommage. Batterie à 89%. Avec boîte et accessoires.',
      price: 4500,
      category: 'electronics',
      city: 'Fès',
      images: ['https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300'],
      user: { name: 'Safiatou Bah', school: 'Université de Fès' },
      created_at: '2024-01-15T08:15:00Z'
    },
    {
      id: '4',
      title: 'Collection de livres d\'économie',
      description: 'Livres de cours d\'économie et gestion. Parfait état, annotations utiles.',
      price: 800,
      category: 'books',
      city: 'Marrakech',
      images: ['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300'],
      user: { name: 'Moussa Sangare', school: 'Université Cadi Ayyad' },
      created_at: '2024-01-15T07:45:00Z'
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? mockItems 
    : mockItems.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Marketplace</h1>
          <p className="text-gray-600 mt-2">
            Achetez et vendez vos objets d'occasion entre étudiants
          </p>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={() => setActiveTab('browse')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'browse'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Parcourir
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
              activeTab === 'create'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Vendre</span>
          </button>
        </div>
      </div>

      {activeTab === 'create' ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Publier une annonce</h2>
          
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Titre de l'annonce</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: iPhone 12 Pro en excellent état"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Prix (DH)</label>
                <input
                  type="number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="2500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Catégorie</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white">
                  {categories.slice(1).map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Ville</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white">
                  <option value="rabat">Rabat</option>
                  <option value="casablanca">Casablanca</option>
                  <option value="fes">Fès</option>
                  <option value="marrakech">Marrakech</option>
                  <option value="agadir">Agadir</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Description</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Décrivez votre article en détail : état, caractéristiques, raison de la vente..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Photos</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <div className="space-y-2">
                  <div className="text-gray-600">
                    Glissez vos photos ici ou cliquez pour sélectionner
                  </div>
                  <button
                    type="button"
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Choisir des fichiers
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Publier l'annonce
            </button>
          </form>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Rechercher un article..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex space-x-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
                <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
                  <Filter className="w-4 h-4" />
                  <span>Filtres</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-gray-900 text-lg line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-green-600">
                      {item.price.toLocaleString()} DH
                    </div>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {categories.find(c => c.value === item.category)?.label}
                    </span>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-gray-100">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                        {item.user.name.charAt(0)}
                      </div>
                      <span className="text-sm text-gray-700">{item.user.name}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{item.city}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>Il y a 2h</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Contacter le vendeur
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};