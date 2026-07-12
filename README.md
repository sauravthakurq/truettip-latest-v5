# TrueTrip - Interactive Travel Planner & AI Assistant

TrueTrip is a premium, interactive travel planning web application featuring modular travel search, discovery features, immersive virtual tours, and a unified AI travel assistant chat interface. 

The application is built with a highly responsive, Apple-inspired design language utilizing smooth animations, dynamic slide-out drawers, and clean typography.

---

## 🚀 Key Features

* **Apple-Style Slim Navigation Rail / Sidebar:** Maximizes on hover/tap, featuring rounded corners, clean icons, and quick-action shortcuts for navigation.
* **Unified AI Chat & Travel Assistant:** Always-accessible bottom chat bar in the chat view with smooth transitions, dynamic file uploads, voice assistant simulation, and automatic scroll-to-bottom handling.
* **Smart Header Scroll Behavior:** The top navigation bar inside the chat automatically slides up to hide when scrolling down, and reappears when scrolling back up. The positioning is absolute to prevent layout jumps or scroll stuttering.
* **Modular Search & Booking Views:**
  * ✈️ **Flights** (`flight.html`)
  * 🏨 **Hotels** (`hotel.html`)
  * 🗺️ **Tours & Activities** (`tour.html`, `activity.html`)
* **Interactive Map Overlay:** Seamless integration showing geographical markers, place details, and itinerary routing.
* **Immersive Features:**
  * 🧭 **Virtual Tour** (`virtual.html`): Virtual 3D/panoramic place exploration.
  * 🧠 **Discovery Quiz** (`quiz.html`): Dynamic travel style assessment to recommend matching destinations.
  * 📂 **Discovery Drawer** (`discovery-drawer.html`): Detailed slide-out panels for saved items, exploring destinations, and itinerary building.

---

## 📂 Project Structure

```bash
├── index.html               # Main application entry point & AI Chat interface
├── explore.html             # Destination explorer page
├── search.html              # Search autocomplete & search results
├── flight.html              # Dedicated flight search mock-up
├── hotel.html               # Dedicated hotel search mock-up
├── tour.html                # Tour package directory
├── activity.html            # Individual activity/destination guides
├── virtual.html             # Virtual reality/panoramic tours page
├── quiz.html                # Interactive recommendation quiz
├── discovery-drawer.html    # Contextual place details drawer
├── manifest.json            # Web App Manifest config (PWA capability)
├── sw.js                    # Service Worker logic for caching/offline support
└── asset/                   # Image assets, icons, and logo graphics
```

---

## 💻 Local Setup & Execution

Since the project uses absolute/relative standard paths and iframes, you should run it using a local HTTP server to avoid CORS issues with cross-frame communications (e.g., `file://` protocol limitations).

### Option 1: VS Code (Recommended)
Install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.

### Option 2: Python HTTP Server
Run the following command in the project directory:
```bash
python3 -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.

### Option 3: Node.js (npx)
Run:
```bash
npx serve
```

---

## 🛠️ Technological Stack

* **Front-end Structure:** Semantic HTML5
* **Styling System:** Vanilla CSS + Tailwind CSS (via CDN)
* **Icons:** Lucide Icons & Custom SVGs
* **Logic:** Plain JavaScript (ES6+)
* **PWA:** Service Workers for offline reliability and mobile installability
