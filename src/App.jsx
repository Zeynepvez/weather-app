import Header from "./components/Header.jsx";
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import DailyForecast from './components/DailyForecast';
import HourlyForecast from './components/HourlyForecast';
import './App.css';


function App() {
  return (
      <div className="app">
          <Header />
          <SearchBar />
          <CurrentWeather />
          <WeatherDetails />
          <DailyForecast />
          <HourlyForecast />
      </div>
  );
}

export default App;
