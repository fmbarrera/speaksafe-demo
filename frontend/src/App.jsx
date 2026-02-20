import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import OperatorView from './pages/OperatorView';
import QualityView from './pages/QualityView';
import DashboardView from './pages/DashboardView';
import RoleSelector from './components/RoleSelector';

function App() {
  const [role, setRole] = useState(null);

  if (!role) {
    return <RoleSelector onSelectRole={setRole} />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-primary-600">SpeakSafe</h1>
                <span className="ml-4 text-sm text-gray-500 font-medium">
                  {role === 'operator' ? 'Operator' : 'Quality Engineer'}
                </span>
              </div>
              <div className="flex items-center">
                <button
                  onClick={() => setRole(null)}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Switch Role
                </button>
              </div>
            </div>
          </div>
        </nav>

        <Routes>
          {role === 'operator' ? (
            <>
              <Route path="/" element={<OperatorView />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Navigate to="/quality" replace />} />
              <Route path="/quality" element={<QualityView />} />
              <Route path="/dashboard" element={<DashboardView />} />
              <Route path="*" element={<Navigate to="/quality" replace />} />
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
