# 🚀 SpeakSafe Demo Cheat Sheet

## Start Servers

**Terminal 1 (Backend):**
```bash
cd backend
./venv/bin/python -m uvicorn main:app --reload --port 8001
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

**Open:** http://localhost:5173 (Chrome or Edge only)

---

## Demo Scripts

### Script 1 - Assembly Issue (30 seconds)
> "This is Sarah Johnson. There was a minor assembly issue on Line 5. We found a broken screw in the component. It took about 20 minutes to fix and we scrapped 50 parts because the fastener was damaged."

**Expected Auto-Fill:**
- Reporter: Sarah Johnson
- Category: Assembly
- Severity: Low
- Line: Line 5
- Downtime: 20 minutes
- Scrap: 50 units
- Cause: "the fastener was damaged"

---

### Script 2 - Contamination Event (30 seconds)
> "My name is Mike Williams. Major contamination on Line 2 at station 4. Someone entered the cleanroom without proper gowning procedures. We had to scrap 200 units and the line was down for 90 minutes."

**Expected Auto-Fill:**
- Reporter: Mike Williams
- Category: Contamination/Near-miss
- Severity: High  
- Line: Line 2
- Downtime: 90 minutes
- Scrap: 200 units
- Cause: "someone entered the cleanroom without proper gowning procedures"

---

## Demo Flow (5 minutes)

1. **Role Selection** → Click "Operator" (0:30)
2. **Voice Recording** → Click mic, say Script 1, click stop (1:00)
3. **Review Auto-Fill** → Show extracted fields (0:30)
4. **Submit** → Click submit button, show success message (0:30)
5. **Switch Role** → Click "Switch Role" → "Quality Engineer" (0:30)
6. **Incident List** → Show incident, use filters (1:00)
7. **Dashboard** → Click "Dashboard", show analytics (1:00)

---

## Key Features to Highlight

✅ Voice-first UX (hands-free)  
✅ Smart NLP extraction (7 fields auto-filled)  
✅ Zero-cost AI (browser-native)  
✅ Dual-role interface  
✅ Real-time analytics  
✅ Compliance-ready (FDA 21 CFR 820)

---

## APIs to Show (Optional)

**Live API Docs:** http://localhost:8001/docs

**Test NLP via curl:**
```bash
curl -X POST http://localhost:8001/api/analyze-transcript \
  -H "Content-Type: application/json" \
  -d '{"transcript": "Major contamination on Line 3, 45 minutes down, 150 units scrapped"}'
```

---

## Troubleshooting

**Mic not working?** Check browser permissions (Chrome/Edge only)  
**Port in use?** `lsof -ti:8001 | xargs kill -9`  
**Reset database?** `rm backend/speaksafe.db`

---

## Stop Servers

Press `Ctrl + C` in each terminal
