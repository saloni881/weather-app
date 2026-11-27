# 🌤️ Weather App

A simple and clean **weather app** built with **HTML, CSS and JavaScript**. Type the name of any city and get its current weather in seconds.

🔗 **Live Demo: https://github.com/saloni881/weather-app** 

---

## ✨ Features

- Search weather by city name
- Shows temperature, weather condition, humidity and wind speed
- Fetches live data from a weather API
- Simple, responsive design that works on mobile and desktop
- No installation needed, runs directly in the browser

---

## 🛠️ Tech Stack

| Technology | Use |
|------------|-----|
| HTML5 | Structure of the page |
| CSS3 | Styling and layout |
| JavaScript | Logic and fetching data from the API |
| Weather API | Provides live weather data |

---

## 📁 Project Structure

```
Weather_App
│
├── index.html   → Page structure
├── style.css    → Design and styling
└── script.js    → Fetches and shows weather data
```

---

## 🚀 How to Run

### 1. Clone the project
```bash
git clone https://github.com/saloni881/weather-app.git
cd weather-app
```

### 2. Add your API key
Get a free API key from the weather API website, then open `script.js` and paste it here:
```javascript
const apiKey = "YOUR_API_KEY";
```

### 3. Open the app
Double-click `index.html` to open it in your browser. That's it!

---

## 🧭 How It Works (Simple Flow)

1. User types a city name and clicks the search button.
2. JavaScript sends a request to the weather API using `fetch()`.
3. The API sends back weather data in JSON format.
4. JavaScript reads the data and updates the page with temperature, humidity, wind and condition.
5. If the city name is wrong, an error message is shown.

---

## 📚 What I Learned

- Working with APIs using `fetch()` and `async/await`
- Handling JSON data
- Updating the page dynamically with the DOM
- Handling errors like wrong city names
- Making a responsive design with CSS

---

## 🔮 Future Improvements

- Show a 5-day forecast
- Add weather icons and animations
- Detect the user's current location automatically
- Add dark/light mode toggle

---

## 👩‍💻 Author

**Sona**
B.Tech (Cyber Security), Bhopal
GitHub: [saloni881](https://github.com/saloni881)

---

⭐ If you like this project, give it a star!
