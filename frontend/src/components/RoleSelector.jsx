import { User, Shield } from 'lucide-react';

function RoleSelector({ onSelectRole }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary-900 mb-4">SpeakSafe</h1>
          <p className="text-xl text-primary-700">
            Hands-free, compliant incident reporting for biomedical device manufacturing
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => onSelectRole('operator')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-transparent hover:border-primary-500"
          >
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Operator</h2>
            <p className="text-gray-600">
              Report incidents using voice recording and view your submissions
            </p>
          </button>

          <button
            onClick={() => onSelectRole('quality')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-transparent hover:border-primary-500"
          >
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Quality Engineer</h2>
            <p className="text-gray-600">
              Review all incidents, manage reports, and view analytics dashboard
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoleSelector;
