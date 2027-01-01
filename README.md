# Live Weather Dashboard

A responsive weather app built with plain HTML, CSS and JavaScript. Search for a city to see its current weather and a 5-day forecast, using the [Open-Meteo API](https://open-meteo.com/).

## Features

- Search for cities around the world
- Current temperature and weather condition, with today's maximum and minimum
- 5-day forecast (including today) with weather icons
- Remembers your last successful search using `localStorage`
- Messages for empty input, unknown cities and network problems
- Responsive layout for desktop and mobile

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, media queries)
- JavaScript (Fetch API, `async`/`await`)
- Open-Meteo Geocoding and Forecast APIs

## Project Structure

```
.
├── index.html   # Page structure
├── style.css    # Styling and responsive design
├── script.js    # API requests and display logic
└── README.md
```

## Getting Started

1. Clone or download this repository.
2. Open `index.html` in your browser.
3. Enter a city name and click **Search**.

You need an internet connection. No API key, installation or build step is required.

## How It Works

1. The Geocoding API converts the city name into latitude and longitude.
2. The Forecast API returns the weather for those coordinates.
3. The script turns the weather codes into labels and icons and displays the results.

## Limitations

- The search uses the first matching result, so cities that share a name may not give the one you expect.
- The date under the city name comes from your device, so it can differ from the local date in the searched city.

## Credits

Weather data by [Open-Meteo](https://open-meteo.com/). Its free API is intended for non-commercial use; check its terms before using this project commercially.
