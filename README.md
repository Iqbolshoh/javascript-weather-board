# ⚡ javascript-weather-board

**WeatherX**: a small four-page weather site in plain HTML, CSS and JavaScript, with a dark neon look. Type a city, press **Search** or <kbd>Enter</kbd>, and the page asks the [OpenWeatherMap](https://openweathermap.org/current) Current Weather API for the temperature and a short description.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![OpenWeatherMap](https://img.shields.io/badge/API-OpenWeatherMap-EB6E4B)
![No build](https://img.shields.io/badge/build-none-brightgreen)
![License](https://img.shields.io/badge/License-MIT-green)

![WeatherX home page](screenshots/01-home.webp)

> 🔑 **API key needed.** The repo does **not** ship an OpenWeatherMap key, and none should ever be committed. Without one, the page says so instead of calling the API. See [Getting Started](#-getting-started) for how to add your own key locally.

## 📑 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🔍 **City search**: one input, the **Search** button or <kbd>Enter</kbd>; an empty input is stopped by the browser.
- 🌡️ **Current temperature** in °C (`units=metric`), rounded.
- ☁️ **Weather description** straight from the API (for example "scattered clouds").
- 📍 **City name** as the API spells it.
- 💬 **Clear messages** for a missing key 🔑, a rejected key, an unknown city ❌, a service error ⚠️ and no connection 📡.
- 🛡 **Safe rendering**: API text is inserted with `textContent`, the city is URL-encoded.
- 🧭 **Four pages**: Home, Weather, About and Contact, with the current page highlighted in the menu.
- 📱 **Responsive**: the header stacks and the search card fits a 390 px phone.
- 🌃 **Neon theme**: dark radial background, cyan glow on the heading and the search card.
- ⚡ **No dependencies**: HTML, one stylesheet and one script. Nothing to install or build.

## 📸 Screenshots

### 🖥 Desktop

| 🏠 Home | ✏️ Empty search |
|---|---|
| ![Home page](screenshots/01-home.webp) | ![Empty search stopped by the browser](screenshots/02-search-empty.webp) |

| 🔑 Search without an API key | 🌦 Weather page |
|---|---|
| ![Search without a key shows a message](screenshots/03-search-no-key.webp) | ![Weather page](screenshots/04-weather-page.webp) |

| 🚀 About | 📬 Contact |
|---|---|
| ![About page](screenshots/05-about.webp) | ![Contact page](screenshots/06-contact.webp) |

### 📱 Mobile (390 px)

| Home | Search without a key | About | Contact |
|---|---|---|---|
| ![Home on a phone](screenshots/07-home-mobile.webp) | ![Search on a phone](screenshots/08-search-mobile.webp) | ![About on a phone](screenshots/09-about-mobile.webp) | ![Contact on a phone](screenshots/10-contact-mobile.webp) |

All screenshots were taken from a local copy with **no API key**, so no real weather result is shown.

## 🕹 How to Use

1. Open the Home or Weather page.
2. Type a city name, for example `Tashkent`.
3. Click **Search** or press <kbd>Enter</kbd>.
4. With a valid key you get the city, the temperature and a description; otherwise a message under the input tells you what went wrong.

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/javascript-weather-board.git
cd javascript-weather-board
```

1. 🔑 Create a free account at [openweathermap.org](https://home.openweathermap.org/users/sign_up) and copy your API key.
2. ✏️ In `script.js`, set `API_KEY` (it holds `YOUR_API_KEY`) to your key **in your local copy only**. Do not commit it.
3. ▶️ Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## 🗂 Structure

```text
javascript-weather-board/
├── index.html      # Home: hero + search card
├── weather.html    # Weather: the search card on its own
├── about.html      # About page
├── contact.html    # Contact page
├── style.css       # neon dark theme, shared by all pages
├── script.js       # API_KEY + getWeather(): calls OpenWeatherMap and renders the result
├── screenshots/    # README images
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 HTML5
- 🎨 CSS3 (radial gradient, `backdrop-filter`, glow shadows)
- ⚙️ JavaScript ES6 (`async`/`await`, `fetch`, form `submit`)
- 🌦 OpenWeatherMap Current Weather API

## 🤝 Contributing

Ideas and fixes are welcome:

1. 🍴 Fork the repository.
2. 🌿 Create a branch: `git checkout -b feature/my-idea`.
3. 💾 Commit your changes and push the branch.
4. 🔁 Open a pull request.

Some ideas: humidity and wind, a 5-day forecast, "use my location", °C/°F switch.

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me on any of these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
