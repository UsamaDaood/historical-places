# Historical Places React App

This is a **React.js web app** for exploring historical places. Users can search for places, mark them as visited, and view detailed information for each place. The app uses **Redux Toolkit** for state management and **React Router** for navigation.

---

## Project Structure

```plaintext
src/
  components/
    Home/
      Home.tsx
      Home.css
    PlaceDetails/
      PlaceDetails.tsx
      PlaceDetails.css
  data/
    mockPlaces.ts
  redux/
    hooks.ts
    store.ts
    placesSlice.ts
  styles/
    colors.ts
  App.tsx
```

---

## Features

- **Search**: Search places by name.
- **Visited Status**: Mark places as visited/unvisited and see the status updated across screens.
- **Place Details**: View detailed information about a place including image, location, and description.
- **Random Suggestion**: Suggest a random place to explore.
- **State Management**: Uses Redux Toolkit for managing places and visited status.
- **Navigation**: Uses React Router for seamless navigation between home and details screens.

---

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd <repository-folder>
```

Install dependencies:

yarn install

# or

npm install
Available Scripts
yarn start
Runs the app in development mode. Open http://localhost:3000 to view it in your browser.
The page reloads automatically when you make changes.

yarn build
Builds the app for production into the build folder.
Optimized, minified, and ready for deployment.

yarn test
Launches the test runner in interactive watch mode.

Colors and Styling
All main colors are managed in src/styles/colors.ts for consistency across components.
CSS files (Home.css and PlaceDetails.css) handle layout and styling of components.

Notes
The “Visited” status persists only during the current session. For full persistence, consider adding localStorage or backend integration.

Images and mock data are located in src/data/mockPlaces.ts.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
