# CompliNode

CompliNode is a full-stack AI-powered financial assistant designed to provide accurate guidance on Indian digital lending compliance, specifically aligned with Reserve Bank of India (RBI) guidelines, as well as general personal finance queries. Built as a monolithic architecture, the application combines a responsive React frontend with a secure Node.js and Express backend.

---

## Technical Stack

* **Frontend:** React.js, Vite, TailwindCSS
* **Backend:** Node.js, Express (v5)
* **AI Integration:** Google Gemini LLM API
* **Deployment Target:** Render (Monolith setup)

---

## Features

* **Regulatory Alignment:** Utilizes a structured context injection strategy to ground LLM responses in official RBI compliance documentation, mitigating hallucination risks.
* **Dynamic Network Monitoring:** Features a live, state-driven connectivity tracker utilizing native browser APIs to detect and display online/offline status in real time.
* **High-Contrast Interface:** Incorporates an accessible, high-contrast user interface with clear visual states for critical input forms and interactive elements.
* **Unified Architecture:** Configured as an Express 5 monolith that securely handles API routing and serves production-ready static assets directly from a single deployment instance.

---

## Project Structure

```text
CompliNode/
├── frontend/          # React source code and configuration
└── server/            # Node.js/Express backend environment
    ├── dist/          # Compiled production build of the frontend
    ├── context.js     # RBI compliance documentation and guidelines
    ├── server.js      # Express server and API entry point
    └── package.json   # Backend dependencies and scripts

```

---

## Installation and Local Setup

### Prerequisites

* Node.js (v18 or higher recommended)
* A valid Google Gemini API Key

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/CompliNode.git
cd CompliNode

```

### 2. Build the Frontend

Navigate to the frontend directory, install dependencies, and compile the static production build:

```bash
cd frontend
npm install
npm run build

```

Move the generated `dist` folder into the `server` directory:

```bash
mv dist ../server/

```

### 3. Configure the Backend

Navigate to the server directory and install the necessary Node modules:

```bash
cd ../server
npm install

```

Create a `.env` file in the root of the `server/` directory and add your API credentials:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
PORT=5000

```

### 4. Run the Application Locally

Start the unified Express server:

```bash
node server.js

```

The application will be accessible locally at `http://localhost:5000`.

---