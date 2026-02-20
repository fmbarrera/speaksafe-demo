# SpeakSafe Frontend

React + Vite frontend with Tailwind CSS and Web Speech API integration.

## Features

- **Voice Recording**: Browser-native Web Speech API (works in Chrome/Edge)
- **NLP-Powered Form Filling**: Auto-extracts fields from voice transcriptions
- **Role-Based Access**: Operator and Quality Engineer views
- **Real-time Dashboard**: Live statistics and filtering
- **Responsive Design**: Clean, professional UI with Tailwind CSS

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Usage

### Operator Flow
1. Select "Operator" role
2. Click the microphone button to start recording
3. Describe the incident verbally
4. Review auto-filled fields
5. Edit if needed and submit

### Quality Engineer Flow
1. Select "Quality Engineer" role
2. View all incidents in a filterable table
3. Click "View Details" to see full incident data
4. Navigate to Dashboard for analytics

## Tech Stack

- React 18
- Vite (build tool)
- Tailwind CSS
- React Router
- Web Speech API
- Lucide React (icons)

## Browser Compatibility

Voice recording requires:
- Chrome 33+
- Edge 79+
- Safari 14.1+ (macOS only)

Note: Firefox does not support Web Speech API.
