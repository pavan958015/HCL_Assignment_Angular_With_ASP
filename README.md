# AngularWithASP

Full-stack web application built with an **ASP.NET Core** backend API (`AngularWithASP.Server`) and an **Angular** frontend (`angularwithasp.client`).

## Tech Stack

- **Backend:** ASP.NET Core (`.NET 10`)
- **Frontend:** Angular `21.2` (`@angular/core`, `@angular/cli`)
- **Integration:** `Microsoft.AspNetCore.SpaProxy` + Angular dev-server proxy (`src/proxy.conf.js`)

## Project Structure

```text
AngularWithASP/
├── AngularWithASP.slnx                     # Visual Studio solution
├── AngularWithASP.Server/                  # ASP.NET Core Web API
│   ├── Controllers/
│   │   └── WeatherForecastController.cs    # GET /weatherforecast endpoint
│   ├── Properties/
│   │   └── launchSettings.json             # Local HTTP/HTTPS launch profiles
│   ├── Program.cs                          # App startup & HTTP request pipeline
│   └── WeatherForecast.cs                  # Forecast data model
└── angularwithasp.client/                  # Angular SPA client
    ├── src/
    │   ├── app/
    │   │   ├── hello/                      # Hello child component (app-hello)
    │   │   ├── app.ts / app.html / app.css # Root component fetching /weatherforecast
    │   │   ├── app-module.ts               # Root NgModule (App, Hello)
    │   │   └── app-routing-module.ts       # Router configuration
    │   ├── index.html
    │   └── proxy.conf.js                   # Proxies /weatherforecast to ASP.NET Core
    └── package.json
```

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js & npm](https://nodejs.org/)
- [Visual Studio 2022](https://visualstudio.microsoft.com/) (v17.8 or later with **ASP.NET and web development** workload) — optional if running via CLI

## Getting Started

### 1. Install client dependencies

```bash
cd angularwithasp.client
npm install
cd ..
```

### 2. Run the application

#### Option A: Visual Studio
1. Open `AngularWithASP.slnx` in Visual Studio.
2. Ensure **Multiple startup projects** is enabled with both `AngularWithASP.Server` and `angularwithasp.client` set to **Start**.
3. Press **F5** (or click **Start**).

#### Option B: Command Line (.NET CLI)
From the repository root:

```bash
dotnet run --project AngularWithASP.Server/AngularWithASP.Server.csproj --launch-profile https
```

### 3. Open in Browser

- **Angular Frontend:** `https://localhost:54993`
- **ASP.NET Core API:** `https://localhost:7057/weatherforecast` (HTTP: `http://localhost:5062/weatherforecast`)

> If your browser warns about the local self-signed HTTPS certificate, proceed to `localhost` or trust the dev certificate with `dotnet dev-certs https --trust`.

## Build & Test

```bash
# Build backend + client solution
dotnet build AngularWithASP.Server/AngularWithASP.Server.csproj

# Build Angular production bundle
cd angularwithasp.client
npm run build

# Run Angular unit tests
npm test
```
