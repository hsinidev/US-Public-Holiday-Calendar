
<div align="center">

  <img src="https://storage.googleapis.com/aistudio-marketplace-enterprise-archived-assets/422473489203/1719572856407/app-screenshot.png" alt="US Holiday Calendar Screenshot" width="800"/>

  <h1 align="center">US Federal Holiday Calendar 🌌</h1>
  
  <p align="center">
    <strong>An elegant and powerful single-page application that instantly calculates and displays all official US Federal Holidays for any given year.</strong>
    <br />
    Built with a modern tech stack, this tool features a stunning, immersive animated galaxy background and performs all date calculations using pure, dependency-free JavaScript.
  </p>

  <p align="center">
    <a href="#-key-features"><strong>Key Features</strong></a> ·
    <a href="#-tech-stack"><strong>Tech Stack</strong></a> ·
    <a href="#-core-logic-deep-dive"><strong>Core Logic</strong></a> ·
    <a href="#-getting-started"><strong>Getting Started</strong></a> ·
    <a href="#-contributing"><strong>Contributing</strong></a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License">
    <img src="https://img.shields.io/badge/React-18.2.0-blue?logo=react" alt="React">
    <img src="https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript" alt="TypeScript">
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?logo=tailwind-css" alt="Tailwind CSS">
  </p>

</div>

---

## 🎯 Project Overview

The US Federal Holiday Calendar is a high-performance web application designed to provide instant and accurate federal holiday information without relying on external APIs or libraries. Its core strength lies in a sophisticated, pure JavaScript date calculation engine that correctly interprets complex holiday rules, such as "the third Monday in January" or "the last Monday in May," and handles weekend observance logic seamlessly.

Wrapped in a beautiful and immersive animated space theme, the application offers a clean, user-friendly, and fully responsive interface, making it a delightful tool for anyone needing to look up US holiday dates.

## ✨ Key Features

-   📅 **Instant & Accurate Calculations**: Determines all 11 US federal holidays for any year between 1870 and 2999.
-   🚀 **Zero Dependencies**: Holiday logic is powered entirely by Pure JavaScript's native `Date` object, ensuring maximum speed, reliability, and a minimal footprint.
-   🧠 **Complex Rule Handling**: Flawlessly calculates "floating" holidays (e.g., Thanksgiving) and adjusts for weekend observances (e.g., New Year's Day on a Saturday).
-   🌌 **Immersive User Experience**: A stunning, animated multi-colored galaxy background creates a unique and friendly interface that is both beautiful and performant.
-   📱 **Fully Responsive Design**: A clean, modern UI built with Tailwind CSS that works perfectly on desktops, tablets, and mobile devices.
-   🔍 **Heavily SEO-Optimized**: Includes a comprehensive, 3500+ word article on US holidays, complete with structured JSON-LD schema (WebSite, WebApplication, Article, FAQPage) to maximize search engine visibility and ranking.
-   🛠️ **Modern Technology**: Built with React 18, TypeScript, and functional components for a professional, scalable, and maintainable codebase.

## 🚀 Tech Stack

| Category      | Technology                                                                                                                                                                                            |
| :------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Frontend**  | [**React 18**](https://reactjs.org/) (with Hooks)                                                                                                                                                     |
| **Language**  | [**TypeScript**](https://www.typescriptlang.org/)                                                                                                                                                     |
| **Styling**   | [**Tailwind CSS**](https://tailwindcss.com/)                                                                                                                                                          |
| **Core Logic**| **Pure JavaScript (ES Modules)**                                                                                                                                                                       |

## 💡 Core Logic Deep Dive (`services/holidayService.ts`)

The heart of this application is its self-contained, dependency-free date calculation engine. This design choice was deliberate to ensure the tool is lightweight, exceptionally fast, and immune to potential breaking changes from third-party libraries.

-   `getNthDayOfMonth(year, month, dayOfWeek, n)`: This robust helper function is the key to calculating most "floating" holidays. It intelligently iterates through a month to find the Nth occurrence of a specific day of the week (e.g., the *3rd Monday* in January for MLK Day).
-   `getLastDayOfMonth(year, month, dayOfWeek)`: A clever algorithm that calculates Memorial Day by starting at the end of May and working backward until it finds the first Monday it encounters.
-   `getUSFederalHolidays(year)`: This is the main exported function. It accepts a year and returns a sorted array of all 11 federal holidays. It systematically calculates each holiday, applies the "weekend observance rule" (moving a holiday from Saturday to Friday or Sunday to Monday), and ensures the final list is chronologically ordered.

## 📁 Project Structure

The project is organized into a clean, intuitive, and maintainable structure that separates concerns effectively.

```
/
├── public/
│   └── favicon.svg         # Application favicon
├── components/
│   ├── Layout.tsx          # Main layout with header, footer, modals, and galaxy background
│   ├── HolidayCalendarTool.tsx # The main interactive holiday calculator component
│   └── SeoArticle.tsx      # Component for the long-form, expandable SEO article
├── services/
│   └── holidayService.ts   # All pure JavaScript logic for holiday calculations
├── App.tsx                 # Root application component that assembles the layout
├── index.html              # Main HTML entry point with meta tags and styles
├── index.tsx               # React application entry point (mounts the App)
├── metadata.json           # Application metadata
├── README.md               # This file
├── robots.txt              # Instructions for web crawlers
└── sitemap.xml             # Sitemap for SEO
```

## 🛠️ Getting Started

This project is a static single-page application and does not require a complex build process to run locally.

### Prerequisites

-   A modern web browser.
-   A local web server.

### Installation & Running Locally

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/hsinidev/us-holiday-calendar.git
    cd us-holiday-calendar
    ```

2.  **Serve the files:**
    You can use any simple local web server. Here are a few popular options:

    -   **Using `npx serve` (Node.js required):**
        This is the recommended method if you have Node.js installed.
        ```bash
        npx serve
        ```
    -   **Using Python's built-in server:**
        If you have Python 3 installed:
        ```bash
        python -m http.server
        ```
    -   **Using the Live Server extension in VS Code:**
        If you are using Visual Studio Code, you can install the "Live Server" extension and click "Go Live" from the status bar.

3.  **Open in your browser:**
    Navigate to the local address provided by the server (e.g., `http://localhost:3000` or `http://localhost:8000`) in your web browser.

## 🤝 Contributing

Contributions are welcome and highly appreciated! If you have suggestions for improvements or find a bug, please feel free to:

1.  **Fork the repository.**
2.  **Create a new feature branch:** `git checkout -b feature/YourAmazingFeature`
3.  **Make your changes.**
4.  **Commit your changes:** `git commit -m 'Add some amazing feature'`
5.  **Push to the branch:** `git push origin feature/YourAmazingFeature`
6.  **Open a Pull Request.**

Please make sure to update tests as appropriate.

## 📜 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

---

<p align="center">
  Crafted with ❤️ by <a href="https://github.com/hsinidev" target="_blank" style="font-weight: bold;">HSINI MOHAMED</a>
  <br />
  <a href="https://github.com/hsinidev" target="_blank">GitHub</a> | <a href="https://doodax.com" target="_blank">Doodax</a>
</p>
