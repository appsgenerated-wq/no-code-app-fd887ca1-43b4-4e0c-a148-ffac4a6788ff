import React from 'react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
       <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <div className='flex items-center space-x-4'>
            <Button href='/recipes' variant='secondary' size='sm'>Browse Recipes</Button>
            <Button href='/create-recipe' size='sm'>Create Recipe</Button>
            <Button onClick={logout} variant='outline' size='sm'>Logout</Button>
          </div>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white p-8 rounded-lg shadow">
              <h2 className="text-2xl font-semibold text-gray-800">Welcome back, {user?.name}!</h2>
              <p className="mt-2 text-gray-600">This is your personal dashboard. Here you can manage your recipes and account settings.</p>
              <div className="mt-6 border-t pt-6">
                <h3 className="text-lg font-medium text-gray-900">Your Recipes</h3>
                <p className="mt-2 text-gray-500">You haven't created any recipes yet.</p>
                 <Button href="/create-recipe" className="mt-4">Create your first recipe</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
