import React from 'react';

const AuthForm = ({ authMode, formData, setFormData, handleAuth }) => {
  return (
    <div className="flex mb-4">
      <button
        onClick={() => setAuthMode('login')}
        className={`flex-1 py-2 px-4 ${authMode === 'login' 
          ? 'bg-blue-500 text-white' 
          : 'bg-gray-200 text-gray-700'
        } rounded-l-lg`}
      >
        Login
      </button>
      <button
        onClick={() => setAuthMode('register')}
        className={`flex-1 py-2 px-4 ${authMode === 'register' 
          ? 'bg-blue-500 text-white' 
          : 'bg-gray-200 text-gray-700'
        } rounded-r-lg`}
      >
        Register
      </button>
    </div>
  );
};

export default AuthForm;