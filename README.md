# AI Profile Guesser

A game where players try to distinguish between LinkedIn profiles scraped from the web and AI-generated profiles generated using StyleGAN3 (for profile images) and GPT-4o (for profile description).

## Overview

The app runs two separate data pipelines to create the "Real vs AI" challenge.

### 1. AI Profile Generation

We generate synthetic profiles on the fly with a multi-step process:

- **Profile Picture**: We grab the fake profiles' portrait from `thispersondoesnotexist.com`. Then, the image is parsed to **Pillow (PIL)**, where it’s converted to RGB, resized to 400x400, and optimized for JPEG quality. This ensures everything’s consistent and reduces API delays.

- **Intelligence**: The image is then sent to **GPT-4o** as a base64 Data URL. The model gets a system prompt with realism rules (e.g., avoiding generic AI buzzwords).

- **Validation**: The output is checked using **OpenAI JSON Schema** and validated by a **Pydantic v2** model to make sure everything fits the correct structure. This includes checking things like career gaps, lateral moves, and creating realistic "About" sections.

### 2. Real Profile Scraper

We gather **real** profile data through a two-step API process:

- **Discovery**: We send a curated search query (`site:linkedin.com/in`) to the **Google Custom Search Engine (CSE) API** to find active indexed LinkedIn profiles.

- **Extraction**: A random profile link from the search results is passed to the **BrightData Dataset API**, which runs an automated browser session to scrape the full profile.

- **Sanitization**: The raw data is cleaned up and mapped to the **same schema** as the AI-generated profile, ensuring the same fields are presented to the user.

### 3. Frontend Architecture

The UI is built with **Vite/React** for fast performance:

- **State Management**: React hooks handle game logic, like tracking streaks and managing loading states.

- **Transitions**: For smooth transitions between profile cards, **Framer Motion**'s `AnimatePresence` creates spring-based animations.

- **Styling**: **Tailwind** provides atomic CSS, giving the app a sleek "glassmorphic" design.

### Project Structure

```text
AI-Profile-Guesser/
├── backend/                # Flask API & Profile Generation
│   ├── app.py              # Main entry point and API routes
│   ├── generate_AI.py      # Logic for synthetic face fetching and GPT-4o text generation
│   ├── generate_real.py    # Google search and LinkedIn scraping integration
│   ├── data/               # Temporary storage for generated/scraped profile data
│   └── requirements.txt    # Python dependencies
├── frontend/               # React (Vite) + TypeScript + Tailwind UI
│   ├── src/
│   │   ├── components/     # Functional components (Game, Card, Landing, Result)
│   │   ├── data/           # API interaction logic and profile types
│   │   └── App.tsx         # Main application layout and state
│   └── package.json        # Frontend dependencies and scripts
├── .env.example            # Template for required API keys
└── README.md               # Project documentation
```

## Usage

### 1. Clone the repository

```bash
git clone https://github.com/violevo/AI-Profile-Guesser.git
cd AI-Profile-Guesser
```

### 2. Install dependencies

```bash
# Backend
cd backend
pip install -r requirements.txt

# Frontend
cd ../frontend
npm install
```

### 3. Configure Environment Variables

Copy the example environment file, then edit `.env` and add your keys.

```bash
cp .env.example .env
```

#### Environment Variables:

| Variable             | Description                        | Get it from                                                               |
| -------------------- | ---------------------------------- | ------------------------------------------------------------------------- |
| `OPENAI_API_KEY`     | For GPT-4o profile generation      | [OpenAI Platform](https://platform.openai.com/api-keys)                   |
| `GOOGLE_API_KEY`     | For finding real LinkedIn profiles | [Google Cloud Console](https://console.cloud.google.com/apis/credentials) |
| `GOOGLE_CSE_ID`      | Custom Search Engine ID            | [Programmable Search](https://programmablesearchengine.google.com/)       |
| `BRIGHTDATA_API_KEY` | Scraping LinkedIn profiles         | [BrightData](https://brightdata.com/)                                     |

### 4. Run the Application

```bash
# Terminal 1: Start backend
cd backend
python app.py

# Terminal 2: Start frontend
cd frontend
npm run dev
```

The app will then be available at `http://localhost:5173` (frontend) with the API at `http://localhost:5000`.

## Contributing & Licensing

Suggestions and bug reports are always welcome, but i cant allow any contributions as the project is being assesed on my own individual work. Feel free to fork and use yourself though!

### License

This project is licensed under the GNU GPLv3 License - see the [LICENSE](LICENSE) file for more details.
