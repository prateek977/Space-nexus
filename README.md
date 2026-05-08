# 🌌 Space Nexus Dashboard

**A futuristic real-time space intelligence SaaS application.**

Space Nexus is a production-ready React application that provides live telemetry of the International Space Station (ISS), aggregates real-time space news, tracks astronauts in space, and features an integrated AI assistant powered by Hugging Face models for on-demand astronomy knowledge.

## 🚀 Features

- **Live ISS Tracking:** Real-time polling via `wheretheiss.at` rendered on a custom glassmorphic Leaflet map.
- **Space News Hub:** Paginated news aggregation from the Spaceflight News API with search functionality.
- **Interactive Analytics:** Speed and altitude distributions using `Recharts` for interactive data visualization.
- **AI Astronomy Assistant:** Integrated chatbot interface powered by the Hugging Face Inference API.
- **Modern UI/UX:** Futuristic glassmorphism design, fluid Framer Motion animations, and dark mode optimizations.
- **Responsive Architecture:** Fully scalable layout from mobile to 4K desktop screens.

---

## 🛠 Technical Stack

**Frontend:**
- React 18 + Vite 5

**Mapping:**
- React Leaflet (`react-leaflet`, `leaflet`)

**Charts:**
- Recharts (`recharts`)

**Styling:**
- Tailwind CSS (with custom glassmorphism utilities)

**Animations:**
- Framer Motion

**AI & State:**
- Hugging Face Inference API (`@huggingface/inference`)
- Zustand (Global state management)

**LLM Model:**
- `mistralai/Mistral-7B-Instruct-v0.2`

---

## 💻 Running Locally

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/space-nexus-dashboard.git
cd "space-nexus-dashboard"
npm install
```

### 2. Environment Setup

Create a `.env` file based on the template:
```bash
cp .env.example .env
```

Open `.env` and fill in your API keys:
```env
VITE_HF_TOKEN=your_huggingface_token
VITE_HF_MODEL=mistralai/Mistral-7B-Instruct-v0.2
VITE_NEWS_API_KEY=your_news_api_key_if_applicable
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000` (or the port specified by Vite).

---

## 🌐 PART 6 — DEPLOYMENT

The application is built to be fully deployable using **Vercel** with secure environment variable management.

### Vercel Deployment Setup

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   # Optional: vercel login your-email@example.com
   ```

3. **First-Time Deployment**
   ```bash
   vercel
   ```
   *During setup:*
   - Set up and deploy? **Yes**
   - Choose Vercel account
   - Link to existing project? **No**
   - Keep default settings for directory and build commands

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```

5. **Future Deployments**
   Simply run `vercel --prod` to push updates.

### GitHub + Vercel Integration (Recommended)

1. **Push code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```
2. **Create Vercel project:** Go to your Vercel Dashboard and click "Add New Project".
3. **Connect Repository:** Select your newly pushed GitHub repository.
4. **Configure Environment Variables:** In the deployment settings, add:
   - `VITE_HF_TOKEN` = `your_token_here`
   - `VITE_HF_MODEL` = `mistralai/Mistral-7B-Instruct-v0.2`
5. **Trigger Deployment:** Click Deploy. Vercel will build the app and give you a production URL.

### 🔒 Important Security Rules
- **Never expose API keys** in frontend source files (e.g., `huggingface.js`).
- **Never commit `.env` files** to GitHub (it is included in `.gitignore`).
- Always use the **Vercel Dashboard** to inject production environment variables.

---

## 📝 Assignment Question

**“Which LLM model did you use in this application, and why?”**

**Answer:**
This application uses the Hugging Face model: **`mistralai/Mistral-7B-Instruct-v0.2`** (via the `VITE_HF_MODEL` environment variable).

**Reason:**
- **Strong conversational performance:** Capable of maintaining coherent dialogue and understanding context.
- **Excellent instruction-following:** Consistently adheres to the "space and astronomy expert" system prompt.
- **Fast inference speed:** Essential for real-time chatbot interactions in a React application.
- **Open-source accessibility:** Highly reliable on the free Hugging Face Inference API tiers.
- **Ideal balance:** Provides an excellent ratio of quality-to-performance, making it highly suitable for astronomy, educational, and real-time dashboard use cases.

---

*Built with ❤️ for the cosmos.*
