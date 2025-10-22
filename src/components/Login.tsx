import React, { useState } from 'react';
import { Target, Lock, User, Key } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple hardcoded credentials
    if (username === 'novomatic' && password === 'dabelun') {
      onLogin();
    } else {
      setError('Username o password non corretti');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 relative overflow-hidden flex items-center justify-center">
      {/* Dartboard pattern background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-32 h-32 rounded-full border-4 border-red-300">
          <div className="w-full h-full rounded-full border-3 border-green-300">
            <div className="w-full h-full rounded-full border-2 border-yellow-300">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-red-200 to-green-200"></div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-20 left-10 w-24 h-24 rounded-full border-3 border-red-200 opacity-60">
          <div className="w-full h-full rounded-full border-2 border-green-200">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-red-100 to-green-100"></div>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full border-2 border-yellow-200 opacity-40">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-100 to-orange-100"></div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md mx-4 border-2 border-red-200 relative overflow-hidden">
        {/* Decorative dart pattern */}
        <div className="absolute top-4 right-4 text-6xl opacity-15 text-red-300">🎯</div>
        <div className="absolute bottom-4 left-4 text-4xl opacity-15 text-green-300">🏹</div>
        
        <div className="text-center mb-8 relative z-10">
          <div className="bg-gradient-to-r from-red-400 to-green-400 p-4 rounded-full shadow-lg border-2 border-white w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <Target className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Soft Darts Tracker
          </h1>
          <p className="text-gray-600">
            Accedi per iniziare a tracciare le partite
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div>
            <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
              <User className="w-4 h-4 inline mr-2" />
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-red-300 focus:border-red-300 transition-all duration-200 bg-gray-50 text-gray-800 hover:bg-gray-100 shadow-sm"
              placeholder="Inserisci username"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
              <Key className="w-4 h-4 inline mr-2" />
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-red-300 focus:border-red-300 transition-all duration-200 bg-gray-50 text-gray-800 hover:bg-gray-100 shadow-sm"
              placeholder="Inserisci password"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 text-red-700 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-400 via-red-500 to-green-400 hover:from-red-500 hover:via-red-600 hover:to-green-500 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:ring-4 focus:ring-red-200 shadow-lg flex items-center justify-center gap-3 border border-red-300"
          >
            <Lock className="w-5 h-5" />
            Accedi
          </button>
        </form>

        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl border-2 border-blue-200 relative z-10">
          <p className="text-sm text-gray-600 text-center">
            <strong>Credenziali condivise:</strong><br />
            Username: <code className="bg-white px-2 py-1 rounded border">novomatic</code><br />
            Password: <code className="bg-white px-2 py-1 rounded border">dabelun</code>
          </p>
        </div>
      </div>
    </div>
  );
}