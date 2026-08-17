# 🐾 Terriertories

Terriertories is a location-based territory game for dog owners, built with React and TypeScript.

Players can claim areas of the map for their dog, earn points for their territory, and take territory from rival dogs.

This project is currently in development and is being built as a way to practise and develop my full-stack software engineering skills.

## 🎮 How It Works

Each dog competes to control territory on the map.

Players can:

- Select a dog
- Claim new territory
- Earn points for claimed territory
- Take territory from another dog
- Lose points when territory is taken
- View the current leaderboard
- See territory ownership through colour-coded areas
- Reset the game

For example, if Biscuit claims a territory, Biscuit earns 10 points.

If Mabel later takes that territory, Biscuit loses 10 points and Mabel gains 10 points.

## ✨ Current Features

- Interactive map
- Territory claiming
- Territory ownership
- Territory stealing
- Point scoring system
- Live leaderboard
- Colour-coded territory by dog
- Dog selection
- Game reset
- Multiple application pages
- Navigation using React Router
- Responsive UI styling

## 🛠️ Built With

- React
- TypeScript
- Vite
- React Router
- React Leaflet
- Leaflet
- OpenStreetMap
- CSS
- Git & GitHub

## 🧠 What I'm Learning

Terriertories is an ongoing learning project.

So far, the project has helped me practise:

- React components
- React state with `useState`
- Passing data and functions with props
- Lifting state between components
- TypeScript interfaces and shared types
- Array methods including `.map()`, `.find()` and `.sort()`
- Conditional rendering
- Event handling
- React Router
- Working with interactive maps
- Organising a React project into pages, components and types
- Git version control

## 🗺️ Current Project Structure

```text
src/
├── components/
│   ├── Leaderboard.tsx
│   ├── MapComponent.tsx
│   └── Navbar.tsx
│
├── pages/
│   ├── Home.tsx
│   ├── LeaderboardPage.tsx
│   └── MapPage.tsx
│
├── types/
│   └── Dog.ts
│
├── App.tsx
└── index.css
```

## 🚀 Running the Project Locally

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project:

```bash
cd terriertories
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open the local URL shown by Vite in your browser.

## 🔮 Planned Features

Terriertories is still under active development. Some ideas for future development include:

- Dog profiles
- User accounts
- Persistent game data
- Backend API
- Database integration
- Authentication
- Improved territory mechanics
- Real-world location/GPS functionality
- Improved map markers
- Expanded leaderboard
- Mobile-friendly gameplay
- Improved UI and branding
- Automated testing

## 📸 Screenshots

Screenshots will be added as the interface develops.

## 📌 Project Status

**In development**

The current version is a front-end prototype. The core territory claiming, ownership, scoring and leaderboard mechanics are working, with further development planned.

---

Built as a learning project while developing my skills in full-stack software engineering.
