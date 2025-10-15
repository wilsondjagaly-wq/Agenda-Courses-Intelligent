import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md">
      <div className="container mx-auto p-6 flex items-center gap-4">
        <i className="fas fa-shopping-basket text-4xl"></i>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Agenda Courses Intelligent</h1>
          <p className="text-blue-100">Planifiez, priorisez et économisez.</p>
        </div>
      </div>
    </header>
  );
};

export default Header;