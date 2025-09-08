import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ArrowLeftRight, ShoppingBag, Users, Shield, MessageCircle, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: ArrowLeftRight,
      title: 'Échanges Monétaires',
      description: 'Échangez vos dirhams contre des FCFA en toute sécurité avec d\'autres étudiants',
      color: 'text-blue-600'
    },
    {
      icon: ShoppingBag,
      title: 'Marketplace',
      description: 'Achetez et vendez vos objets d\'occasion entre étudiants subsahariens',
      color: 'text-green-600'
    },
    {
      icon: MessageCircle,
      title: 'Chat Sécurisé',
      description: 'Communiquez directement avec les autres utilisateurs via notre système de messagerie',
      color: 'text-orange-600'
    },
    {
      icon: Shield,
      title: 'Transactions Sécurisées',
      description: 'Profils vérifiés et système de signalement pour votre sécurité',
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-8"
      >
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Échangez et Vendez
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
              Entre Étudiants
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            La plateforme dédiée aux étudiants subsahariens au Maroc pour échanger des devises
            et acheter/vendre des objets d'occasion en toute confiance.
          </p>
        </div>

        {user ? (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/exchanges"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-center space-x-2">
                <ArrowLeftRight className="w-5 h-5" />
                <span>Échanges Monétaires</span>
              </div>
            </Link>
            <Link
              to="/marketplace"
              className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-center space-x-2">
                <ShoppingBag className="w-5 h-5" />
                <span>Marketplace</span>
              </div>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Créer un compte
            </Link>
            <Link
              to="/login"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-all duration-200 transform hover:scale-105"
            >
              Se connecter
            </Link>
          </div>
        )}
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="space-y-12"
      >
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-gray-900">
            Pourquoi choisir EchangeMaroc ?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une plateforme conçue spécialement pour répondre aux besoins des étudiants subsahariens
            vivant au Maroc.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100"
            >
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold">1000+</div>
            <div className="text-blue-100">Étudiants actifs</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold">500+</div>
            <div className="text-blue-100">Échanges réalisés</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold">8+</div>
            <div className="text-blue-100">Villes couvertes</div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      {!user && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Rejoignez la communauté
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Inscrivez-vous gratuitement et commencez à échanger avec d'autres étudiants
              subsahariens dès aujourd'hui.
            </p>
            <Link
              to="/register"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Créer un compte gratuit
            </Link>
          </div>
        </motion.section>
      )}
    </div>
  );
};