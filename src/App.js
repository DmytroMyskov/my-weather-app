import React, { useState, useEffect } from 'react';

// --- Icons & backgrounds ---
const weatherAssets = {
  'Clear': {
    icon: 'https://openweathermap.org/img/wn/01d@2x.png',
    background: 'linear-gradient(to top, #2193b0, #6dd5ed)',
  },
  'Clouds': {
    icon: 'https://openweathermap.org/img/wn/03d@2x.png',
    background: 'linear-gradient(to top, #606c88, #3f4c6b)',
  },
  'Rain': {
    icon: 'https://openweathermap.org/img/wn/09d@2x.png',
    background: 'linear-gradient(to top, #09203f, #537895)',
  },
  'Drizzle': {
    icon: 'https://openweathermap.org/img/wn/10d@2x.png',
    background: 'linear-gradient(to top, #09203f, #537895)',
  },
  'Thunderstorm': {
    icon: 'https://openweathermap.org/img/wn/11d@2x.png',
    background: 'linear-gradient(to top, #141e30, #243b55)',
  },
  'Snow': {
    icon: 'https://openweathermap.org/img/wn/13d@2x.png',
    background: 'linear-gradient(to top, #757f9a, #d7dde8)',
  },
  'Default': {
    icon: 'https://openweathermap.org/img/wn/50d@2x.png',
    background: 'linear-gradient(to top, #2c3e50, #4ca1af)',
  }
};

// --- Styles ---
const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&display=swap');

    * {
        box-sizing: border-box;
    }

    body, html, #root {
        margin: 0;
        padding: 0;
        height: 100%;
        width: 100%;
    }

    .weather-app-container {
        font-family: 'Montserrat', sans-serif;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        padding: 20px;
        transition: background-image 1s ease-in-out;
    }

    .weather-card {
        background-color: rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(12px);
        border-radius: 20px;
        padding: 2rem;
        width: 100%;
        max-width: 450px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        color: white;
        text-align: center;
        opacity: 0;
        transform: translateY(20px);
        animation: fadeIn 1.2s ease forwards;
    }

    @keyframes fadeIn {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .search-bar {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 2rem;
    }

    .search-bar input {
        flex: 1;
        padding: 0.8rem 1rem;
        border-radius: 25px;
        border: 1px solid rgba(255, 255, 255, 0.5);
        background-color: rgba(255, 255, 255, 0.25);
        color: white;
        font-size: 1rem;
        outline: none;
        transition: background 0.3s;
    }
    .search-bar input::placeholder {
        color: #eee;
    }
    .search-bar input:focus {
        background: rgba(255, 255, 255, 0.35);
    }

    .search-bar button {
        padding: 0.8rem 1.2rem;
        border-radius: 25px;
        border: none;
        background-color: #fff;
        color: #333;
        font-size: 1rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    .search-bar button:hover {
        background-color: #f0f0f0;
        transform: scale(1.05);
    }

    .weather-info h1 {
        font-size: 3.8rem;
        margin: 0;
        font-weight: 700;
    }

    .weather-info h2 {
        font-size: 1.75rem;
        margin: 0 0 0.5rem;
        font-weight: 500;
    }
    
    .weather-icon {
        width: 110px;
        height: 110px;
        margin: 1rem 0;
        animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-8px); }
    }

    .weather-description {
        font-size: 1.2rem;
        text-transform: capitalize;
        margin-bottom: 1.5rem;
        opacity: 0;
        animation: fadeIn 1.5s ease forwards;
        animation-delay: 0.5s;
    }

    .weather-details {
        display: flex;
        justify-content: space-around;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
        margin-top: 1rem;
    }

    .detail-item {
        flex: 1 1 40%;
        text-align: center;
        opacity: 0;
        transform: translateY(15px);
        animation: detailFadeIn 0.8s ease forwards;
    }

    @keyframes detailFadeIn {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .detail-item:nth-child(1) { animation-delay: 0.2s; }
    .detail-item:nth-child(2) { animation-delay: 0.4s; }
    .detail-item:nth-child(3) { animation-delay: 0.6s; }
    .detail-item:nth-child(4) { animation-delay: 0.8s; }
    .detail-item:nth-child(5) { animation-delay: 1s; }

    .detail-item p {
        margin: 0;
        font-size: 1.2rem;
        font-weight: 600;
    }
    .detail-item span {
        font-size: 0.85rem;
        color: #eee;
    }

    .error-message, .loading-message {
        margin-top: 2rem;
        font-size: 1.2rem;
    }

    /* --- Responsive --- */
    @media (max-width: 600px) {
        .weather-card {
            padding: 1.2rem;
            max-width: 95%;
        }
        .weather-info h1 {
            font-size: 2.8rem;
        }
        .weather-info h2 {
            font-size: 1.3rem;
        }
        .weather-icon {
            width: 90px;
            height: 90px;
        }
        .weather-details {
            flex-direction: column;
            gap: 0.8rem;
        }
    }
`;

// --- Counter animation hook ---
function useAnimatedNumber(targetValue, duration = 800) {
  const [animatedValue, setAnimatedValue] = useState(targetValue);

  useEffect(() => {
    let start = animatedValue;
    let startTime;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const value = start + (targetValue - start) * progress;
      setAnimatedValue(value);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [targetValue, duration]);

  return Math.round(animatedValue);
}

export default function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [background, setBackground] = useState(weatherAssets.Default.background);

  const API_KEY = 'c86690a6439441e90f0344c50303bad6';

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    if (API_KEY === 'YOUR_API_KEY') {
      setError("Please insert your API key in the code.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=en`);
      if (!response.ok) {
        throw new Error('City not found. Try again.');
      }
      const data = await response.json();
      setWeatherData(data);

      const weatherCondition = data.weather[0].main;
      setBackground(weatherAssets[weatherCondition]?.background || weatherAssets.Default.background);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Kyiv');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  const formatTime = (timestamp, timezone) => {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toUTCString().match(/\d{2}:\d{2}/)[0];
  };

  // Animate numbers
  const temp = useAnimatedNumber(weatherData?.main?.temp ?? 0);
  const feelsLike = useAnimatedNumber(weatherData?.main?.feels_like ?? 0);

  return (
    <>
      <style>{styles}</style>
      <div className="weather-app-container" style={{ background: background }}>
        <div className="weather-card">
          <form onSubmit={handleSearch} className="search-bar">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city..."
            />
            <button type="submit">Search</button>
          </form>

          {loading && <p className="loading-message">Loading...</p>}
          {error && <p className="error-message">{error}</p>}

          {weatherData && (
            <div className="weather-info">
              <h2>{weatherData.name}</h2>
              <img
                src={weatherAssets[weatherData.weather[0].main]?.icon || weatherAssets.Default.icon}
                alt="weather icon"
                className="weather-icon"
              />
              <h1>{temp}°C</h1>
              <p className="weather-description">{weatherData.weather[0].description}</p>

              <div className="weather-details">
                <div className="detail-item">
                  <p>{feelsLike}°C</p>
                  <span>Feels like</span>
                </div>
                <div className="detail-item">
                  <p>{weatherData.main.humidity}%</p>
                  <span>Humidity</span>
                </div>
                <div className="detail-item">
                  <p>{weatherData.wind.speed.toFixed(1)} m/s</p>
                  <span>Wind</span>
                </div>
                <div className="detail-item">
                  <p>{formatTime(weatherData.sys.sunrise, weatherData.timezone)}</p>
                  <span>Sunrise</span>
                </div>
                <div className="detail-item">
                  <p>{formatTime(weatherData.sys.sunset, weatherData.timezone)}</p>
                  <span>Sunset</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
