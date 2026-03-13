# 🧠 Synthetica: The Debating Researcher

**Synthetica** is an innovative AI-powered research assistant that fights confirmation bias by simulating a panel of experts with opposing viewpoints. Instead of a single homogenized answer, Synthetica orchestrates a multi-agent debate to surface nuances, hidden risks, and 360-degree insights on any complex topic.

![Synthetica Header](https://raw.githubusercontent.com/username/synthetica/main/public/header-preview.png) *(Note: Replace with actual screenshot after pushing)*

## 🚀 The Problem & Solution

**The Problem:** Most AI tools provide a single "authoritative" answer that often hides complexity, avoids controversy, or leans into a single perspective. This creates digital echo chambers.

**The Solution:** Synthetica uses a **Multi-Agent Orchestration** loop:
1.  **Orchestrator:** Analyzes your query and defines 3 distinct expert personas with unique ideological backgrounds.
2.  **Debaters:** Each persona formulates an independent, strong stance.
3.  **Rebuttal Round:** Experts review each other's arguments and provide sharp, analytical critiques.
4.  **Synthesizer:** A final impartial agent reviews the entire transcript to produce a structured report highlighting consensus, contention, and underlying biases.

## ✨ Key Features

-   **Dynamic Persona Generation:** AI agents are tailored specifically to your query.
-   **Energy-Efficient Backend:** Optimized to consolidate 8+ agent interactions into just 3 high-density API calls.
-   **Live Process Streaming:** Watch the "thoughts" of the agents in real-time via Server-Sent Events (SSE).
-   **Rich Markdown Reports:** Beautifully formatted insights ready for professional use.
-   **Modern Tech Stack:** Built with Next.js 16 (App Router), Tailwind CSS v4, and Framer Motion.

## 🛠️ Tech Stack

-   **Frontend:** [Next.js](https://nextjs.org/), [React](https://reactjs.org/), [Tailwind CSS](https://tailwindcss.com/)
-   **Backend:** Next.js Route Handlers (Node.js)
-   **AI:** [Google Gemini 2.5 Flash](https://ai.google.dev/) (via `@google/genai`)
-   **Animations:** [Framer Motion](https://www.framer.com/motion/)
-   **Icons:** [Lucide React](https://lucide.dev/)

## 🚦 Getting Started

### Prerequisites

-   Node.js 18+
-   A Google AI Studio API Key ([Get one here](https://aistudio.google.com/))

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/synthetica.git
    cd synthetica
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root directory:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛡️ License

Distributed under the MIT License. See `LICENSE` for more information.

---

*Built with vibe and innovation for the future of research.*
