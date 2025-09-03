# 🚀 **HOW TO START EVERYTHING - CareerPath AI**
## **Complete Startup Guide for Hackathon Demo**

---

## ⚡ **QUICK START (3 Commands)**

### **Option 1: Manual Start (Recommended for Demo)**

#### **Terminal 1 - Python ML Engine**
```powershell
cd d:\hackthon\ml_engine
python app.py
```
**Wait for:** ✅ *"ML models trained successfully!"* and *"Running on http://127.0.0.1:5001"*

#### **Terminal 2 - Node.js Backend**  
```powershell
cd d:\hackthon\backend
npm start
```
**Wait for:** ✅ *"🤖 MACHINE LEARNING MODELS ACTIVE"* and server running on port 5000

#### **Terminal 3 - React Frontend**
```powershell
cd d:\hackthon\frontend
npm start
```
**Wait for:** ✅ *"Compiled successfully!"* and *"Local: http://localhost:3000"*

---

## 🔧 **TROUBLESHOOTING STARTUP ISSUES**

### **Problem 1: Port Already in Use**
```powershell
# Check what's using the ports
netstat -ano | findstr ":3000"
netstat -ano | findstr ":5000" 
netstat -ano | findstr ":5001"

# Kill processes if needed
taskkill /F /PID <process_id>
```

### **Problem 2: Python Dependencies Missing**
```powershell
cd d:\hackthon\ml_engine
python -m pip install -r requirements.txt
```

### **Problem 3: Node.js Dependencies Missing**
```powershell
# Backend
cd d:\hackthon\backend
npm install

# Frontend  
cd d:\hackthon\frontend
npm install
```

### **Problem 4: Frontend Won't Start**
```powershell
# Try the batch file
d:\hackthon\frontend\start.bat

# Or use PowerShell Set-Location
Set-Location d:\hackthon\frontend
npm start
```

---

## 📋 **STARTUP CHECKLIST**

### **Before Starting:**
- [ ] All terminals are open and ready
- [ ] You're in the correct directories
- [ ] Dependencies are installed
- [ ] No conflicting processes on ports 3000, 5000, 5001

### **After Starting Each Service:**
- [ ] **Python ML Engine**: See "ML models trained successfully!"
- [ ] **Node.js Backend**: See "MACHINE LEARNING MODELS ACTIVE"  
- [ ] **React Frontend**: See "Compiled successfully!"
- [ ] **All URLs Accessible**: Check http://localhost:3000, :5000, :5001

---

## 🌐 **VERIFY EVERYTHING IS WORKING**

### **1. Test Python ML Engine**
Open browser: http://localhost:5001/health
**Expected:** `{"status": "healthy", "message": "CareerPath ML Engine is running"}`

### **2. Test Node.js Backend**
Open browser: http://localhost:5000/api/health  
**Expected:** Health check response with ML models status

### **3. Test React Frontend**
Open browser: http://localhost:3000
**Expected:** CareerPath AI homepage with navigation

### **4. Test Full Integration**
- Go to http://localhost:3000
- Navigate to "Resume Analyzer" 
- Paste sample resume text
- Click "Analyze Resume"
**Expected:** ML-powered analysis results

---

## 🎯 **DEMO DAY STARTUP SEQUENCE**

### **30 Minutes Before Presentation:**

#### **Step 1: Clean Startup**
```powershell
# Close all previous instances
# Open 3 new PowerShell terminals
```

#### **Step 2: Start Services in Order**
```powershell
# Terminal 1 (Python ML)
cd d:\hackthon\ml_engine
python app.py
# Wait for ML models to load...

# Terminal 2 (Node.js Backend)  
cd d:\hackthon\backend
npm start
# Wait for "MODELS ACTIVE" message...

# Terminal 3 (React Frontend)
cd d:\hackthon\frontend  
npm start
# Wait for "Compiled successfully"...
```

#### **Step 3: Verify Everything**
- [ ] Visit http://localhost:3000 - Frontend loads
- [ ] Test resume analysis - ML predictions work
- [ ] Test job recommendations - Data loads correctly
- [ ] Test chatbot - AI responses working
- [ ] Check all navigation links work

### **5 Minutes Before Presentation:**
- [ ] All 3 services running smoothly
- [ ] Demo data ready to paste
- [ ] Browser tabs open to key pages
- [ ] Backup demo screenshots ready

---

## 🔥 **SAMPLE DEMO DATA**

### **Resume Text for Demo:**
```
John Smith
Software Engineer | 5 years experience

SKILLS:
- Python, JavaScript, React, Node.js
- Machine Learning, TensorFlow, AWS
- SQL, MongoDB, Docker, Kubernetes
- Agile Development, Team Leadership

EXPERIENCE:
Senior Software Developer at TechCorp (2020-2025)
- Led development of ML-powered analytics platform
- Managed team of 5 developers
- Implemented microservices architecture
- Increased system performance by 40%

Junior Developer at StartupXYZ (2019-2020)  
- Built web applications using React and Python
- Collaborated with cross-functional teams
- Developed RESTful APIs and databases

EDUCATION:
Bachelor of Science in Computer Science
University of Technology (2015-2019)
```

### **Career Profile for Testing:**
- **Years Experience:** 5
- **Education:** Bachelor's Degree
- **Location:** San Francisco
- **Current Role:** Senior Developer
- **Skills:** Python, React, Machine Learning, AWS

---

## ⚙️ **ADVANCED STARTUP OPTIONS**

### **Option 2: Batch Files (If Available)**
```powershell
# Start all services with batch files
d:\hackthon\ml_engine\start.bat
d:\hackthon\backend\start.bat  
d:\hackthon\frontend\start.bat
```

### **Option 3: Docker (If Configured)**
```powershell
# If you have Docker setup
docker-compose up -d
```

### **Option 4: Production Mode**
```powershell
# Frontend production build
cd d:\hackthon\frontend
npm run build
npm install -g serve
serve -s build -l 3000
```

---

## 🚨 **EMERGENCY BACKUP PLAN**

### **If Live Demo Fails:**
1. **Have screenshots ready** of key features
2. **Explain the ML concepts** with code snippets  
3. **Show the architecture** diagram
4. **Demonstrate code** in IDE instead of browser
5. **Focus on technical implementation** discussion

### **Backup Demo URLs:**
- **Python ML API:** http://localhost:5001/health
- **Node.js API:** http://localhost:5000/api/health
- **Architecture:** Show the three-terminal setup

---

## 📱 **MOBILE/NETWORK SETUP**

### **For Network Demo:**
```powershell
# Find your IP address
ipconfig

# Access from other devices:
# http://YOUR_IP:3000 (Frontend)
# http://YOUR_IP:5000 (Backend)  
# http://YOUR_IP:5001 (ML Engine)
```

### **Firewall Settings:**
- Allow Node.js through Windows Firewall
- Allow Python through Windows Firewall
- Ensure ports 3000, 5000, 5001 are open

---

## ✅ **FINAL VERIFICATION SCRIPT**

```powershell
# Run this to check everything is working
curl http://localhost:5001/health
curl http://localhost:5000/api/health
curl http://localhost:3000

# All should return successful responses
```

---

## 🎯 **SUCCESS INDICATORS**

### **You're Ready When You See:**
✅ **Python ML Engine:** "ML models trained successfully!" + "Running on http://127.0.0.1:5001"  
✅ **Node.js Backend:** "MACHINE LEARNING MODELS ACTIVE" + API endpoints listed  
✅ **React Frontend:** "Compiled successfully!" + "Local: http://localhost:3000"  
✅ **Demo Test:** Resume analysis returns ML predictions  
✅ **No Errors:** All services running without red error messages  

---

## 🚀 **YOU'RE READY FOR DEMO!**

Your CareerPath AI is now fully operational with:
- ✅ Python ML Engine serving custom models
- ✅ Node.js Backend providing hybrid AI/ML APIs  
- ✅ React Frontend with interactive user interface
- ✅ Complete end-to-end ML pipeline working
- ✅ Real-time predictions and analysis ready

**Time to show the judges what you've built!** 🏆
