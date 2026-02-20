# SpeakSafe - Personal Setup Guide

**Your step-by-step guide to running the SpeakSafe demo**

---

## ⚡ Quick Start (If Already Set Up)

If you've already installed dependencies, just run these two commands in separate terminals:

**Terminal 1 - Backend:**
```bash
cd backend
./venv/bin/python -m uvicorn main:app --reload --port 8001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open: **http://localhost:5173** in Chrome or Edge

---

## 📋 First Time Setup

### Step 1: Setup Backend

Open a terminal and run:

```bash
# Navigate to backend folder
cd backend

# Create Python virtual environment (first time only)
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install Python dependencies (first time only)
pip install -r requirements.txt

# Start the backend server
./venv/bin/python -m uvicorn main:app --reload --port 8001
```

✅ **Success indicators:**
- You should see: `Uvicorn running on http://127.0.0.1:8001`
- API docs available at: http://localhost:8001/docs

⚠️ **Keep this terminal running!**

---

### Step 2: Setup Frontend

Open a **NEW terminal** (keep the backend running) and run:

```bash
# Navigate to frontend folder
cd frontend

# Install Node dependencies (first time only)
npm install

# Start the frontend development server
npm run dev
```

✅ **Success indicators:**
- You should see: `Local: http://localhost:5173/`
- Message says: `ready in XXX ms`

⚠️ **Keep this terminal running too!**

---

## 🎯 Using the Application

### Open the App
1. Open **Chrome** or **Edge** browser
2. Navigate to: **http://localhost:5173**

### Demo as Operator
1. Click **"Operator"** on the role selection screen
2. Click the **microphone button** (blue circle)
3. Say your incident report, for example:
   > "This is John Smith reporting a major contamination issue on Line 3. We had to scrap 150 units because someone entered the cleanroom without proper gowning. The line was down for about 45 minutes."
4. Click the **red button** to stop recording
5. Watch the form auto-fill!
6. Review the extracted data
7. Click **"Submit Incident"**
8. Scroll down to see your **personal dashboard** update

### Demo as Quality Engineer
1. Click **"Switch Role"** at the top right
2. Select **"Quality Engineer"**
3. View the **incident list** with all reports
4. Click **"Filters"** to search by category/severity/line
5. Click **"View Details"** on any incident to see full information
6. Click **"Dashboard"** to see analytics and statistics

---

## 🎤 Voice Recording Tips

### Supported Phrases for Name Extraction:
- "This is [Your Name] reporting..."
- "I am [Your Name] and there was..."
- "My name is [Your Name]. There was..."

### Example Scripts to Try:

**Assembly Issue:**
> "This is Sarah Johnson. There was a minor assembly issue on Line 5. We found a broken screw in the component. It took about 20 minutes to fix and we scrapped 50 parts because the fastener was damaged."

**Contamination Event:**
> "My name is Mike Williams. Major contamination on Line 2 at station 4. Someone entered the cleanroom without proper gowning procedures. We had to scrap 200 units and the line was down for 90 minutes."

**Near Miss:**
> "I am Jane Doe reporting a near miss on Line 1. We caught a contamination risk early, no harm done. Prevented potential scrap."

---

## 🛠️ Troubleshooting

### Backend won't start?
**Problem:** Port 8001 is already in use  
**Solution:** Find and kill the process:
```bash
lsof -ti:8001 | xargs kill -9
```

### Frontend won't start?
**Problem:** Port 5173 is already in use  
**Solution:** Find and kill the process:
```bash
lsof -ti:5173 | xargs kill -9
```

### Microphone not working?
- **Check:** Browser permissions - Chrome/Edge should ask for microphone access
- **Check:** System microphone is enabled in System Preferences > Security & Privacy
- **Browser:** Must use Chrome or Edge (Firefox doesn't support Web Speech API)
- **URL:** Must be on localhost or https (required for microphone access)

### Speech recognition not extracting data?
- Speak clearly and at a moderate pace
- Mention key words: "major", "minor", "contamination", "assembly", "Line X"
- Include numbers for downtime and scrap: "45 minutes", "150 units"

### Database issues?
**Reset the database:**
```bash
cd backend
rm speaksafe.db
# Database will be recreated automatically on next backend start
```

---

## 📁 Project Structure

```
ChatDemo/
├── backend/                # Python FastAPI server
│   ├── main.py            # API routes
│   ├── models.py          # Database models
│   ├── nlp_extractor.py   # NLP field extraction
│   ├── requirements.txt   # Python dependencies
│   ├── venv/              # Virtual environment (created on setup)
│   └── speaksafe.db       # SQLite database (auto-created)
│
├── frontend/              # React application
│   ├── src/
│   │   ├── pages/        # Operator, Quality, Dashboard views
│   │   ├── components/   # Reusable UI components
│   │   ├── hooks/        # useSpeechRecognition hook
│   │   └── api.js        # API client
│   ├── package.json
│   └── node_modules/     # Node dependencies (created on npm install)
│
└── README.md             # Full documentation
```

---

## 🎬 Demo Presentation Tips

### What to Highlight:
1. **Voice-First UX** - Hands-free reporting saves time
2. **Smart NLP** - AI extracts: category, severity, line, downtime, scrap, cause, name
3. **Zero-Cost AI** - Uses browser-native speech recognition (no API fees)
4. **Dual Roles** - Operator reports, Quality reviews
5. **Real-Time Analytics** - Dashboard shows problem hotspots by line/severity/type
6. **Compliance-Ready** - Designed for FDA-regulated environments (21 CFR 820)

### Live Demo Flow (5 minutes):
1. Show role selector (0:30)
2. Record voice incident as Operator (1:00)
3. Show auto-filled form (0:30)
4. Submit and show success (0:30)
5. Switch to Quality role (0:30)
6. Show incident list with filters (1:00)
7. Show dashboard with analytics (1:00)

---

## 📞 Quick Reference

**Backend URL:** http://localhost:8001  
**API Docs:** http://localhost:8001/docs  
**Frontend URL:** http://localhost:5173

**Backend Start:**
```bash
cd backend
./venv/bin/python -m uvicorn main:app --reload --port 8001
```

**Frontend Start:**
```bash
cd frontend
npm run dev
```

**Stop Servers:**
- Press `Ctrl + C` in each terminal

---

## ✨ You're Ready!

Your SpeakSafe MVP is ready for the vibe coding competition. Good luck! 🚀
