import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { SparklesIcon, PhotoIcon, UsersIcon } from '@heroicons/react/24/outline';

const HomePage = () => {
  const features = [
    {
      icon: <SparklesIcon className="h-10 w-10 text-indigo-500" />,
      title: 'Discover Unique Recipes',
      description: 'Explore a curated collection of vibrant and delicious purple-themed dishes from around the world.'
    },
    {
      icon: <PhotoIcon className="h-10 w-10 text-indigo-500" />,
      title: 'Showcase Your Creations',
      description: 'Upload your own purple food recipes with beautiful photos and detailed instructions for others to enjoy.'
    },
    {
      icon: <UsersIcon className="h-10 w-10 text-indigo-500" />,
      title: 'Join a Foodie Community',
      description: 'Connect with fellow food enthusiasts, share tips, and rate your favorite recipes.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Header />
      <main>
        <Hero
          title="Taste the Spectrum of Purple"
          subtitle="From vibrant ube desserts to rich beet salads, PurplePlate is your home for discovering and sharing the most beautiful and delicious purple food recipes."
          primaryAction={{ text: 'Explore Recipes', href: '/recipes' }}
          secondaryAction={{ text: 'Join for Free', href: '/register' }}
        />

        <section id="features" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Everything a Purple Food Lover Needs</h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">Create, share, and discover amazing recipes in one place.</p>
            </div>
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center h-20 w-20 rounded-xl bg-indigo-100 mx-auto">
                    {feature.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-gray-900">{feature.title}</h3>
                  <p className="mt-4 text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-indigo-700">
          <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              <span className="block">Ready to start cooking?</span>
            </h2>
            <p className="mt-4 text-lg leading-6 text-indigo-200">
              Sign up today and add a splash of purple to your plate.
            </p>
            <Link to="/register" className="mt-8 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-indigo-600 bg-white hover:bg-indigo-50 sm:w-auto">
              Create Your Free Account
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
