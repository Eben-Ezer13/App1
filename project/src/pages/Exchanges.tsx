import React, { useState } from 'react';
import { Plus, ArrowLeftRight, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const Exchanges: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'create' | 'browse'>('browse');
  const [exchangeType, setExchangeType] = useState<'dh_to_fcfa' | 'fcfa_to_dh'>('dh_to_fcfa');

  const mockExchanges = [
    {
      id: '1',
      user: { name: 'Ahmed Kone', city: 'Rabat', school: 'Université Mohammed V' },
      type: 'dh_to_fcfa',
      amount: 1000,
      rate: 52.5,
      status: 'active',
      created_at: '2024-01-15T10:00:00Z'
    },
    {
      id: '2',
      user: { name: 'Fatou Diallo', city: 'Casablanca', school: 'ENSAM' },
      type: 'fcfa_to_dh',
      amount: 50000,
      rate: 0.019,
      status: 'active',
      created_at: '2024-01-15T09:30:00Z'
    },
    {
      id: '3',
      user: { name: 'Ibrahim Traore', city: 'Fès', school: 'Université Sidi Mohamed Ben Abdellah' },
      type: 'dh_to_fcfa',
      amount: 2500,
      rate: 52.0,
      status: 'matched',
      created_at: '2024-01-15T08:15:00Z'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Échanges Monétaires</h1>
          <p className="text-gray-600 mt-2">
            Échangez vos dirhams contre des FCFA avec d'autres étudiants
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
            <span>Créer une offre</span>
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
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Créer une offre d'échange</h2>
          
          <form className="space-y-6">
            <div className="space-y-4">
              <label className="text-sm font-medium text-gray-700">Type d'échange</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setExchangeType('dh_to_fcfa')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    exchangeType === 'dh_to_fcfa'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <span className="font-medium">DH → FCFA</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    J'ai des dirhams, je veux des FCFA
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setExchangeType('fcfa_to_dh')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    exchangeType === 'fcfa_to_dh'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <span className="font-medium">FCFA → DH</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    J'ai des FCFA, je veux des dirhams
                  </p>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Montant ({exchangeType === 'dh_to_fcfa' ? 'DH' : 'FCFA'})
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="1000"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Taux proposé
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={exchangeType === 'dh_to_fcfa' ? '52.50' : '0.019'}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Description (optionnel)
              </label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Précisions sur l'échange, lieu de rencontre préféré, etc."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Publier l'offre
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
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Taux de change indicatif</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>1 DH = 52.30 FCFA</div>
              <div>1 FCFA = 0.0191 DH</div>
            </div>
          </div>

          <div className="space-y-4">
            {mockExchanges.map((exchange) => (
              <div key={exchange.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-semibold">
                        {exchange.user.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{exchange.user.name}</h3>
                        <p className="text-sm text-gray-600">
                          {exchange.user.school} • {exchange.user.city}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <ArrowLeftRight className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">
                          {exchange.type === 'dh_to_fcfa' ? 'DH → FCFA' : 'FCFA → DH'}
                        </span>
                      </div>
                      <div className="text-lg font-semibold text-gray-900">
                        {exchange.amount.toLocaleString()} {exchange.type === 'dh_to_fcfa' ? 'DH' : 'FCFA'}
                      </div>
                      <div className="text-sm text-gray-600">
                        Taux: {exchange.rate}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    {exchange.status === 'active' && (
                      <>
                        <div className="flex items-center space-x-1 text-green-600">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">Actif</span>
                        </div>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                          Contacter
                        </button>
                      </>
                    )}
                    {exchange.status === 'matched' && (
                      <div className="flex items-center space-x-1 text-orange-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm">En cours</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};