# ⚡ javascript-weather-board

**WeatherX**: a one-page weather search in plain HTML, CSS and JavaScript, with a dark neon look. Type a city, press **Search**, and the page asks the [OpenWeatherMap](https://openweathermap.org/current) Current Weather API for the temperature and a short description.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![OpenWeatherMap](https://img.shields.io/badge/API-OpenWeatherMap-EB6E4B)
![No build](https://img.shields.io/badge/build-none-brightgreen)
![License](https://img.shields.io/badge/License-MIT-green)

![WeatherX home page](screenshots/01-home.webp)

> 🔑 **API key needed.** The repo does **not** ship an OpenWeatherMap key, and none should ever be committed. Without one, every search fails. See [Getting Started](#-getting-started) for how to add your own key locally.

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

- 🔍 **City search**: one input and a **Search** button.
- 🌡️ **Current temperature** in °C (`units=metric`).
- ☁️ **Weather description** straight from the API (for example "scattered clouds").
- 📍 **City name** as the API spells it.
- ❌ **Error line** when the request does not return a result.
- 🌃 **Neon theme**: dark radial background, cyan glow on the heading and the search card.
- ⚡ **No dependencies**: HTML, one stylesheet and one script. Nothing to install or build.

## 📸 Screenshots

| 🖥 Home | 🔑 Search without an API key |
|---|---|
| ![Home page](screenshots/01-home.webp) | ![Search without a key shows an error](screenshots/02-search-no-key.webp) |

| 📱 Mobile (390 px) |
|---|
| ![Home page on a phone](screenshots/03-home-mobile.webp) |

All screenshots were taken from a local copy with **no API key**, so no real weather result is shown.

## 🕹 How to Use

1. Open the page.
2. Type a city name, for example `Tashkent`.
3. Click **Search**.
4. With a valid key you get the city, the temperature and a description; otherwise an error line appears under the input.

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/javascript-weather-board.git
cd javascript-weather-board
```

1. 🔑 Create a free account at [openweathermap.org](https://home.openweathermap.org/users/sign_up) and copy your API key.
2. ✏️ In `script.js`, replace `YOUR_API_KEY` with your key **in your local copy only**. Do not commit it.
3. ▶️ Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## 🗂 Structure

```text
javascript-weather-board/
├── index.html      # the page: header, hero, search card, footer
├── style.css       # neon dark theme
├── script.js       # getWeather(): calls the OpenWeatherMap API and renders the result
├── weather.html    # search-card fragment (not linked from the page)
├── about.html      # "About" fragment (not linked from the page)
├── contact.html    # "Contact" fragment (not linked from the page)
├── screenshots/    # README images
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 HTML5
- 🎨 CSS3 (radial gradient, `backdrop-filter`, glow shadows)
- ⚙️ JavaScript ES6 (`async`/`await`, `fetch`)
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

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me here:

<div align="center">
  <table>
    <tr>
      <td>
        <a href="https://iqbolshoh.uz" target="_blank">
          <img src="https://img.icons8.com/color/48/domain.png"
               height="40" width="40" alt="Website" title="Website" />
        </a>
      </td>
      <td>
        <a href="mailto:iilhomjonov777@gmail.com" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/gmail.svg"
               height="40" width="40" alt="Email" title="Email" />
        </a>
      </td>
      <td>
        <a href="https://github.com/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/github.svg"
               height="40" width="40" alt="GitHub" title="GitHub" />
        </a>
      </td>
      <td>
        <a href="https://linkedin.com/in/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/linkedin.svg"
               height="40" width="40" alt="LinkedIn" title="LinkedIn" />
        </a>
      </td>
      <td>
        <a href="https://t.me/+998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/telegram.svg"
               height="40" width="40" alt="Telegram" title="Telegram" />
        </a>
      </td>
      <td>
        <a href="https://wa.me/998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/whatsapp.svg"
               height="40" width="40" alt="WhatsApp" title="WhatsApp" />
        </a>
      </td>
      <td>
        <a href="https://instagram.com/iqbolshoh.dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg"
               height="40" width="40" alt="Instagram" title="Instagram" />
        </a>
      </td>
      <td>
        <a href="https://x.com/iqbolshoh_dev" target="_blank">
          <img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white"
               height="40" width="40" alt="X" title="X (Twitter)" />
        </a>
      </td>
      <td>
        <a href="https://www.youtube.com/@iqbolshoh_dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/youtube.svg"
               height="40" width="40" alt="YouTube" title="YouTube" />
        </a>
      </td>
    </tr>
  </table>
</div>
