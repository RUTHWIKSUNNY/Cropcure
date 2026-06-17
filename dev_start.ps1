Write-Host "Checking dependencies..."

# ML Service Setup
Write-Host "1. Setting up ML Service..."
Set-Location "ml_service"
# Using the virtual environment created during setup
.\.venv\Scripts\pip install -r requirements.txt
Write-Host "Training initial models..."
.\.venv\Scripts\python train.py
Set-Location ..

# Backend Setup
Write-Host "2. Setting up Backend..."
Set-Location "server"
npm install
Set-Location ..

Write-Host "3. Starting Services in separate windows..."

# Start ML Service
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd ml_service; .\.venv\Scripts\uvicorn app:app --reload --port 8000"

# Start Backend Server
# Note: Assumes MongoDB is running at the URI in server/.env
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd server; npm run dev"

# Start Frontend Client
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd client; python -m http.server 3000"

Write-Host "------------------------------------------------"
Write-Host "AgriPredict is starting!"
Write-Host "Frontend: http://localhost:3000"
Write-Host "Backend: http://localhost:5000"
Write-Host "ML Service: http://localhost:8000"
Write-Host "------------------------------------------------"
Write-Host "Ensure you have your MongoDB instance running."
