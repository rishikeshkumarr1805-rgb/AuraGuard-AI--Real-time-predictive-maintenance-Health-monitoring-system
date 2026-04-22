🚀 AuraGuard AI
Real-time Predictive Maintenance & Health Monitoring System
📌 Overview

AuraGuard AI is an intelligent system designed to predict equipment failures before they occur. It uses advanced Machine Learning models like LSTM and Random Forest to estimate Remaining Useful Life (RUL) and monitor system health in real time.

The platform provides an interactive dashboard for visualization, fault simulation, and decision support, helping industries shift from reactive to predictive maintenance.

⚙️ Features
🔍 Real-time sensor data monitoring
📊 Remaining Useful Life (RUL) prediction
⚡ Health score & failure probability
📈 Interactive dashboard with live graphs
🧠 LSTM (time-series) + Random Forest models
🚨 Alerts & risk level detection
🛠️ Fault injection simulation
📉 Performance metrics (MAE, RMSE)
🌐 Web-based UI (React + Tailwind)
🔗 FastAPI backend with WebSocket support
🏗️ System Architecture
Sensor Data → Preprocessing → ML Models → Prediction → Dashboard → Decision Support
🧠 Technologies Used
Backend: Python, FastAPI
Frontend: React, Tailwind CSS
ML Models: TensorFlow (LSTM), Scikit-learn (Random Forest)
Data Handling: NumPy, Pandas
Communication: WebSocket (real-time streaming)
📊 Dataset
NASA CMAPSS Turbofan Engine Dataset
Multivariate time-series data for predictive maintenance
🚀 Installation
# Clone the repository
git clone https://github.com/your-username/auraguard-ai.git

# Navigate to project folder
cd auraguard-ai
🔧 Backend Setup
pip install -r requirements.txt
uvicorn main:app --reload
💻 Frontend Setup
cd frontend
npm install
npm run dev
▶️ Usage
Start backend server
Run frontend application
Open browser at http://localhost:5173
Monitor real-time data and predictions
📈 Output
Remaining Useful Life (RUL)
Health Score (0–100)
Failure Probability (%)
Risk Levels (Low / Medium / High)
🔮 Future Scope
IoT sensor integration
Cloud deployment
Mobile application
Advanced Explainable AI (XAI)
Multi-machine monitoring
🤝 Contributing

Contributions are welcome! Feel free to fork the repo and submit pull requests.

📜 License

This project is for educational and research purposes.

👨‍💻 Author

Akash / Rishikesh
BTech / MCA (Data Science)
