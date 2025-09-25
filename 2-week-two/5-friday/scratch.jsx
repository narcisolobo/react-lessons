// src/App.jsx (using Zustand)

import ThemeDisplay from './components/ThemeDisplay';
import ThemeControls from './components/ThemeControls';
import useThemeStore from './stores/themeStore'; // NEW: Import the store to get current theme for App's background

function App() {
  const { mode, primaryColor } = useThemeStore((state) => ({
    mode: state.mode,
    primaryColor: state.primaryColor,
  }));

  const appStyle = {
    padding: '20px',
    minHeight: '100vh',
    background: mode === 'dark' ? '#333' : '#fff',
    color: mode === 'dark' ? '#fff' : '#333',
    border: `1px solid ${primaryColor}`, // Apply primary color from store
  };

  return (
    <div style={appStyle}>
      {/* Apply global style directly */}
      <h1>Global Theme Manager (Zustand)</h1>
      <ThemeDisplay />
      <ThemeControls />
    </div>
  );
}

export default App;
