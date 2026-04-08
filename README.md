## Smart Crop Advisory System for Small and Marginal Farmers

This repository contains the **Smart Crop Advisory System**, an AI-driven, multilingual advisory platform to support small and marginal farmers with real-time, personalized agricultural guidance.

### High-Level Features

- **Core Advisory Services**
  - Real-time crop advisory (location, soil, weather, crop history-aware)
  - Soil health management and fertilizer guidance
  - Weather-based alerts and warnings
  - Pest/disease detection via image-based diagnosis
- **User Experience**
  - Multilingual UI with native language support
  - Voice assistance for low-literacy users
  - Mobile-first, PWA-ready frontend
  - Basic offline capabilities
- **Market Intelligence**
  - Real-time commodity prices and trends
  - Demand forecasting
  - Supply-chain visibility and buyer connectivity

### Tech Stack (Initial Plan)

- **Backend**
  - Node.js + Express.js
  - MongoDB
  - REST APIs (GraphQL-ready structure)
- **AI/ML**
  - Python 3.8+ (separate `ml/` module, to be added)
  - TensorFlow/PyTorch (for model training and inference)
- **Frontend**
  - React + TypeScript
  - Material UI
  - i18next for internationalization
  - PWA support

### Project Structure

```text
smart-crop-advisory/
├── backend/                 # Backend API services (Node/Express)
├── frontend/                # React web app (farmer & officer UI)
├── docs/                    # Project documentation
├── assets/                  # Images, icons, media
├── config/                  # Configuration (env samples, constants)
├── tests/                   # Cross-cutting test utilities
└── .cursor/                 # Cursor rules and metadata (editor automation)
```

> Note: In your local machine this repository is located at `C:\Users\nithi\final year project`.

### Setup Instructions

#### Prerequisites

- Node.js **v16+**
- Python **3.8+**
- MongoDB (local or cloud)
- Git

#### Backend

```bash
cd "C:\Users\nithi\final year project\backend"
npm install
npm run dev
```

#### Frontend

```bash
cd "C:\Users\nithi\final year project\frontend"
npm install
npm start
```

### Next Steps

1. Implement core backend services in `backend/` (auth, farmer profile, advisory engine, integrations).
2. Scaffold React PWA in `frontend/` with multilingual and voice support.
3. Add `ml/` module for AI/ML models (disease detection, recommendation engine).
4. Integrate weather and market data APIs.
5. Harden offline experience (service workers, caching strategy).


