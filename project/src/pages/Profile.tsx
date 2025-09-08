import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Edit, Star, ArrowLeftRight, ShoppingBag, MapPin, School, Phone, Mail, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  const mockProfile = {
    name: 'Aminata Diallo',
    school: 'INSEA Rabat',
    city: 'Rabat',
    phone: '+212 6 12 34 56 78',
    joinedAt: '2024-01-01',
    isVerified: true,
    rating: 4.8,
    totalExchanges: 12,
    totalSales: 8
  };

  const recentActivity = [
    {
      id: '1',
      type: 'exchange',
      description: 'Échange de 1500 DH contre 78,750 FCFA',
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: '2',
      type: 'sale',
      description: 'Vente d\'un MacBook Pro 13"',
      date: '2024-01-14',
      status: 'completed'
    },
    {
      id: '3',
      type: 'exchange',
      description: 'Échange de 50,000 FCFA contre 950 DH',
      date: '2024-01-12',
      status: 'completed'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <h1 className="text-3xl font-bold text-gray-900">Mon Profil</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Edit className="w-4 h-4" />
          <span>Modifier</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-start space-x-6">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {mockProfile.name.split(' ').map(n => n.charAt(0)).join('')}
                </div>
                {mockProfile.isVerified && (
                  <div className="absolute -bottom-1 -right-1 bg-green-500 text-white rounded-full p-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center space-x-3">
                    <h2 className="text-2xl font-bold text-gray-900">{mockProfile.name}</h2>
                    {mockProfile.isVerified && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                        Vérifié
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-1 mt-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-medium text-gray-900">{mockProfile.rating}</span>
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-600">{mockProfile.totalExchanges + mockProfile.totalSales} transactions</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <School className="w-4 h-4" />
                    <span>{mockProfile.school}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{mockProfile.city}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>{mockProfile.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>{user?.email}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Membre depuis janvier 2024</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistiques</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ArrowLeftRight className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-700">Échanges</span>
                </div>
                <span className="font-semibold text-gray-900">{mockProfile.totalExchanges}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-4 h-4 text-green-600" />
                  <span className="text-gray-700">Ventes</span>
                </div>
                <span className="font-semibold text-gray-900">{mockProfile.totalSales}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-gray-700">Note moyenne</span>
                </div>
                <span className="font-semibold text-gray-900">{mockProfile.rating}/5</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-blue-500 to-green-500 rounded-xl p-6 text-white"
          >
            <h3 className="text-lg font-semibold mb-2">Niveau Confiance</h3>
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-white bg-opacity-20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <span className="font-semibold">85%</span>
            </div>
            <p className="text-sm mt-2 text-blue-100">
              Excellent niveau de confiance dans la communauté
            </p>
          </motion.div>
        </div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Activité Récente</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="p-6 flex items-center space-x-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                activity.type === 'exchange' ? 'bg-blue-100' : 'bg-green-100'
              }`}>
                {activity.type === 'exchange' ? (
                  <ArrowLeftRight className={`w-5 h-5 ${
                    activity.type === 'exchange' ? 'text-blue-600' : 'text-green-600'
                  }`} />
                ) : (
                  <ShoppingBag className={`w-5 h-5 ${
                    activity.type === 'exchange' ? 'text-blue-600' : 'text-green-600'
                  }`} />
                )}
              </div>
              <div className="flex-1">
                <p className="text-gray-900 font-medium">{activity.description}</p>
                <p className="text-gray-600 text-sm">{activity.date}</p>
              </div>
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                Terminé
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};