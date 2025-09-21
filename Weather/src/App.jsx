import "./App.css";
import { useState } from "react";
import CitySearch from "./Citysearch";
import CurrentWaether from "./currentWeather";
import axios from "axios";
import {
  Container,
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
  IconButton,
} from "@mui/material";
import { Brightness4, Brightness7, Description } from "@mui/icons-material";

function App() {
  const [mode, setMode] = useState("dark");
  const [weatherData, setWeatherData] = useState(null);
  const theme = createTheme({
    palette: {
      mode: mode,
    },
  });
  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const fetchWeather = (city) => {
    const apiKEY = "c562bcd1195b9f46373bd78b784a5a7c";
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKEY}&units=metric&lang=ar`
      )
      .then((res) => {
        const { main, weather, wind, name } = res.data;
        const weatherDetails = {
          city: name,
          temp: main.temp,
          Description: weather[0].description,
          icon: weather[0].main,
          minTemp: main.temp_min,
          maxTemp: main.temp_max,
          humidity: main.humidity,
          windSpeed: wind.speed,
        };
        setWeatherData(weatherDetails);
      })
      .catch((error) => {
        setWeatherData(null);
      });
  };
  const fetchWeatherByLocation = (latitude, longitude) => {
    const apiKEY = "c562bcd1195b9f46373bd78b784a5a7c";
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKEY}&units=metric&lang=ar`
      )
      .then((response) => {
        const { main, weather, wind, name } = response.data;
        const weatherDetails = {
          city: name,
          temp: main.temp,
          Description: weather[0].description,
          icon: weather[0].main,
          minTemp: main.temp_min,
          maxTemp: main.temp_max,
          humidity: main.humidity,
          windSpeed: wind.speed,
        };
        setWeatherData(weatherDetails);
      })
      .catch((error) => {
        setWeatherData(null);
      });
  };

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="sm" sx={{ marginTop: 5 }}>
        <CssBaseline />
        <Box display="flex" justifyContent="flex-end" mb={2}>
          <IconButton
            onClick={toggleTheme}
            color="inherit"
            style={{
              outline: "none",
              position: "absolute",
              left: "90%",
              right: "30px",
              top: "50px",
            }}
          >
            {mode == "dark" ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Box>

        <CitySearch
          onSearch={fetchWeather}
          OnGitLocation={fetchWeatherByLocation}
        />
        {weatherData && <CurrentWaether data={weatherData} />}
      </Container>
    </ThemeProvider>
  );
}

export default App;
