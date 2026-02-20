import { useState, useEffect } from 'react';
import { Clock, Package, AlertCircle } from 'lucide-react';
import { api } from '../api';

function OperatorDashboard({ reporter }) {
  const [myIncidents, setMyIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (reporter) {
      loadMyIncidents();
    }
  }, [reporter]);

  const loadMyIncidents = async () => {
    setLoading(true);
    try {
      const allIncidents = await api.getIncidents();
      // Filter to only show this operator's incidents
      const filtered = allIncidents.filter(inc => inc.reporter === reporter);
      setMyIncidents(filtered);
    } catch (error) {
      console.error('Error loading incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    const colors = {
      High: 'bg-red-100 text-red-800 border-red-200',
      Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      Low: 'bg-green-100 text-green-800 border-green-200',
    };
    return colors[severity] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryColor = (category) => {
    return category === 'Assembly' 
      ? 'bg-blue-100 text-blue-800 border-blue-200'
      : 'bg-purple-100 text-purple-800 border-purple-200';
  };

  // Calculate stats
  const totalIncidents = myIncidents.length;
  const totalDowntime = myIncidents.reduce((sum, inc) => sum + (inc.downtime_minutes || 0), 0);
  const totalScrap = myIncidents.reduce((sum, inc) => sum + (inc.scrap_quantity || 0), 0);
  const highSeverityCount = myIncidents.filter(inc => inc.severity === 'High').length;

  if (!reporter) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">My Incident Reports</h3>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary-700">Total Reports</span>
            <Package className="w-5 h-5 text-primary-600" />
          </div>
          <p className="text-2xl font-bold text-primary-900">{totalIncidents}</p>
        </div>

        <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-orange-700">Total Downtime</span>
            <Clock className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-2xl font-bold text-orange-900">{totalDowntime} min</p>
        </div>

        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-red-700">High Severity</span>
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-2xl font-bold text-red-900">{highSeverityCount}</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Total Scrap</span>
            <Package className="w-5 h-5 text-gray-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{totalScrap} units</p>
        </div>
      </div>

      {/* Recent Incidents List */}
      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-primary-500 border-t-transparent"></div>
        </div>
      ) : myIncidents.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No incidents reported yet. Submit your first report above!</p>
        </div>
      ) : (
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Recent Submissions</h4>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {myIncidents.slice(0, 10).map((incident) => (
              <div key={incident.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-primary-300 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex gap-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getCategoryColor(incident.category)}`}>
                      {incident.category}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getSeverityColor(incident.severity)}`}>
                      {incident.severity}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(incident.timestamp).toLocaleDateString()} {new Date(incident.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-900 mb-1">{incident.line} {incident.station && `- ${incident.station}`}</p>
                <p className="text-sm text-gray-700 line-clamp-2">{incident.description}</p>
                {(incident.downtime_minutes || incident.scrap_quantity) && (
                  <div className="mt-2 flex gap-4 text-xs text-gray-600">
                    {incident.downtime_minutes && (
                      <span>⏱️ {incident.downtime_minutes} min downtime</span>
                    )}
                    {incident.scrap_quantity && (
                      <span>📦 {incident.scrap_quantity} units scrapped</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default OperatorDashboard;
