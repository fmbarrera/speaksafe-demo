import { useState } from 'react';
import { Mic, MicOff, Send, Loader2, CheckCircle } from 'lucide-react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { api } from '../api';
import OperatorDashboard from '../components/OperatorDashboard';

function OperatorView() {
  const { isListening, transcript, isSupported, startListening, stopListening, resetTranscript } = useSpeechRecognition();
  const [formData, setFormData] = useState({
    reporter: '',
    line: '',
    station: '',
    product_type: '',
    batch_lot: '',
    category: '',
    severity: '',
    description: '',
    downtime_minutes: '',
    scrap_quantity: '',
    suspected_cause: '',
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [dashboardKey, setDashboardKey] = useState(0);

  const handleStartRecording = () => {
    resetTranscript();
    setFormData({
      reporter: formData.reporter,
      line: formData.line,
      station: '',
      product_type: '',
      batch_lot: '',
      category: '',
      severity: '',
      description: '',
      downtime_minutes: '',
      scrap_quantity: '',
      suspected_cause: '',
    });
    startListening();
  };

  const handleStopRecording = async () => {
    stopListening();
    if (transcript.trim()) {
      setIsAnalyzing(true);
      try {
        const analysis = await api.analyzeTranscript(transcript);
        setFormData(prev => ({
          ...prev,
          reporter: prev.reporter || analysis.reporter || '',
          description: transcript,
          category: analysis.category || '',
          severity: analysis.severity || '',
          line: analysis.line || prev.line,
          downtime_minutes: analysis.downtime_minutes || '',
          scrap_quantity: analysis.scrap_quantity || '',
          suspected_cause: analysis.suspected_cause || '',
        }));
      } catch (error) {
        console.error('Error analyzing transcript:', error);
        setFormData(prev => ({ ...prev, description: transcript }));
      } finally {
        setIsAnalyzing(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const incidentData = {
        reporter: formData.reporter,
        line: formData.line,
        station: formData.station || null,
        product_type: formData.product_type,
        batch_lot: formData.batch_lot || null,
        category: formData.category,
        severity: formData.severity,
        description: formData.description,
        downtime_minutes: formData.downtime_minutes ? parseInt(formData.downtime_minutes) : null,
        scrap_quantity: formData.scrap_quantity ? parseInt(formData.scrap_quantity) : null,
        suspected_cause: formData.suspected_cause || null,
        original_transcript: transcript || formData.description,
      };
      
      await api.createIncident(incidentData);
      setShowSuccess(true);
      setDashboardKey(prev => prev + 1); // Refresh dashboard
      setTimeout(() => {
        setShowSuccess(false);
        setFormData({
          reporter: formData.reporter,
          line: '',
          station: '',
          product_type: '',
          batch_lot: '',
          category: '',
          severity: '',
          description: '',
          downtime_minutes: '',
          scrap_quantity: '',
          suspected_cause: '',
        });
        resetTranscript();
      }, 2000);
    } catch (error) {
      console.error('Error submitting incident:', error);
      alert('Failed to submit incident. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isSupported) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <p className="text-yellow-700">
            Speech recognition is not supported in your browser. Please use Chrome or Edge for voice recording.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Report New Incident</h2>

        {/* Voice Recording Section */}
        <div className="mb-8 p-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <div className="text-center">
            <button
              onClick={isListening ? handleStopRecording : handleStartRecording}
              disabled={isAnalyzing}
              className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 transition-all ${
                isListening
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                  : 'bg-primary-500 hover:bg-primary-600'
              } text-white shadow-lg disabled:opacity-50`}
            >
              {isListening ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
            </button>
            <p className="text-lg font-medium text-gray-700 mb-2">
              {isListening ? 'Recording... Tap to stop' : 'Tap to start recording'}
            </p>
            {isAnalyzing && (
              <div className="flex items-center justify-center text-primary-600">
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                <span>Analyzing transcript...</span>
              </div>
            )}
            {transcript && !isListening && (
              <div className="mt-4 p-4 bg-white rounded-lg border text-left">
                <p className="text-sm text-gray-600 mb-1">Transcription:</p>
                <p className="text-gray-900">{transcript}</p>
              </div>
            )}
          </div>
        </div>

        {/* Incident Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reporter Name *
              </label>
              <input
                type="text"
                required
                value={formData.reporter}
                onChange={(e) => setFormData({ ...formData, reporter: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Line *
              </label>
              <input
                type="text"
                required
                value={formData.line}
                onChange={(e) => setFormData({ ...formData, line: e.target.value })}
                placeholder="e.g., Line 3"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Station
              </label>
              <input
                type="text"
                value={formData.station}
                onChange={(e) => setFormData({ ...formData, station: e.target.value })}
                placeholder="e.g., Station 2"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product / Device Type *
              </label>
              <input
                type="text"
                required
                value={formData.product_type}
                onChange={(e) => setFormData({ ...formData, product_type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Batch / Lot Number
              </label>
              <input
                type="text"
                value={formData.batch_lot}
                onChange={(e) => setFormData({ ...formData, batch_lot: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Select...</option>
                <option value="Assembly">Assembly</option>
                <option value="Contamination/Near-miss">Contamination/Near-miss</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Severity *
              </label>
              <select
                required
                value={formData.severity}
                onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Select...</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Downtime (minutes)
              </label>
              <input
                type="number"
                min="0"
                value={formData.downtime_minutes}
                onChange={(e) => setFormData({ ...formData, downtime_minutes: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Scrap Quantity
              </label>
              <input
                type="number"
                min="0"
                value={formData.scrap_quantity}
                onChange={(e) => setFormData({ ...formData, scrap_quantity: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Suspected Cause
            </label>
            <input
              type="text"
              value={formData.suspected_cause}
              onChange={(e) => setFormData({ ...formData, suspected_cause: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary-600 text-white py-3 px-4 rounded-md hover:bg-primary-700 font-medium flex items-center justify-center disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Submit Incident
              </>
            )}
          </button>
        </form>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-sm mx-4 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Incident Submitted!</h3>
            <p className="text-gray-600">Your incident report has been recorded successfully.</p>
          </div>
        </div>
      )}

      {/* Operator Dashboard */}
      <OperatorDashboard key={dashboardKey} reporter={formData.reporter} />
    </div>
  );
}

export default OperatorView;
