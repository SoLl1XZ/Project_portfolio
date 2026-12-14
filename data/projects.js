window.PORTFOLIO_DATA = {
  "generated": "2026-12-14T09:00",
  "projects": [
    {
      "folder": "macro_dashboard",
      "title": "Macro Dashboard",
      "description": "A static dashboard with over 390 macroeconomic charts covering the world economy, stocks, commodities, four regions and 28 countries, where every country opens with the same core panels. A Python script pulls the data from public sources (FRED, ECB, OECD, IMF, BIS, Eurostat, the World Bank, Statistics Denmark, Japan's finance ministry and central bank, and GetDeploying), and GitHub Actions refreshes it every day. The page draws the charts with Chart.js and adds signals such as a z-score heatmap and a release calendar, country comparisons, search and fullscreen zoom.",
      "tags": [
        "Python",
        "JavaScript",
        "Chart.js",
        "HTML/CSS"
      ],
      "links": {
        "Live site": "https://soll1xz.github.io/Macro-Dashboard/",
        "GitHub": "https://github.com/SoLl1XZ/Macro-Dashboard"
      },
      "updated": "2026-12-14",
      "image": "images/macro_dashboard.jpg"
    },
    {
      "folder": "stock_engine",
      "title": "Stock Engine",
      "description": "A static lookup site for US-listed stocks. Search by ticker or company name to see price history against the S&P 500 and the sector, key figures, financial statements and growth rates. A Python pipeline builds the pages from SEC EDGAR and Yahoo Finance data, and GitHub Actions publishes them.",
      "tags": [
        "Python",
        "JavaScript",
        "HTML/CSS",
        "GitHub Actions"
      ],
      "links": {
        "Live site": "https://soll1xz.github.io/Stock_engine/",
        "GitHub": "https://github.com/SoLl1XZ/Stock_engine"
      },
      "updated": "2026-12-11",
      "image": "images/stock_engine.jpg"
    },
    {
      "folder": "madplan",
      "title": "Madplan",
      "description": "A meal planner built as a private Claude artifact. Claude plans a week of protein-rich dinners that reuse ingredients and stay within a weekly budget, and the page turns them into one merged shopping list grouped by store section, with checkboxes for use on a phone in the shop. Dishes can be swapped one at a time, saved as favorites and placed on any day, or added by typing the name of a dish. The plan respects a list of foods to avoid, and items already in the pantry are left off the shopping list. The logic lives in pure, tested JavaScript functions, and the data is kept in the artifact's database.",
      "tags": [
        "JavaScript",
        "HTML/CSS",
        "Claude artifacts"
      ],
      "links": {},
      "updated": "2026-12-14"
    }
  ]
};
