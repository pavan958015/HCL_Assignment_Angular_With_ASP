# AngularWithASP

Full-stack web application built with an **ASP.NET Core** Web API backend (`AngularWithASP.Server`), **Entity Framework Core** with SQL Server LocalDB persistence, and an **Angular** frontend (`angularwithasp.client`).

## Tech Stack

- **Backend:** ASP.NET Core (`.NET 10`)
- **Database / ORM:** Entity Framework Core `10.0` (`Microsoft.EntityFrameworkCore.SqlServer`, `Design`, `Tools`) with SQL Server LocalDB
- **Frontend:** Angular `21.2` (`@angular/core`, `@angular/cli`, `@angular/forms`)
- **Integration:** `Microsoft.AspNetCore.SpaProxy` + Angular dev-server proxy (`src/proxy.conf.js`)

## Features

- **Hello Banner (`app-hello`):** Starter child component rendered above the dashboard cards.
- **Weather Forecast (`app-root`):** Fetches a 5-day forecast from `GET /weatherforecast` via `WeatherForecastService`.
- **Contoso Pizza (`app-contoso-pizza`):** Lists, adds (`POST /pizza`), and deletes (`DELETE /pizza/{id}`) pizzas backed by `PizzaService` and SQL Server LocalDB (`AngularWithASP` database, `dbo.Pizzas` table).

## Project Structure

```text
AngularWithASP/
├── AngularWithASP.slnx                           # Visual Studio solution
├── AngularWithASP.Server/                        # ASP.NET Core Web API
│   ├── Controllers/
│   │   ├── PizzaController.cs                    # CRUD endpoints (/Pizza)
│   │   └── WeatherForecastController.cs          # GET /weatherforecast endpoint
│   ├── Data/
│   │   └── AppDbContext.cs                       # EF Core DbContext & seed data
│   ├── Migrations/                               # EF Core migrations (InitialCreate)
│   ├── Models/
│   │   ├── Pizza.cs                              # Pizza entity model
│   │   └── WeatherForecast.cs                    # Forecast data model
│   ├── Services/
│   │   ├── PizzaServices.cs                      # EF Core-backed PizzaService
│   │   └── WeatherForecastService.cs             # Weather forecast generator
│   ├── Properties/
│   │   └── launchSettings.json                   # Local HTTP/HTTPS launch profiles
│   ├── appsettings.json                          # LocalDB connection string
│   └── Program.cs                                # DI & HTTP request pipeline
└── angularwithasp.client/                        # Angular SPA client
    ├── src/
    │   ├── app/
    │   │   ├── contoso-pizza/                    # ContosoPizza component (app-contoso-pizza)
    │   │   ├── hello/                            # Hello component (app-hello)
    │   │   ├── app.ts / app.html / app.css       # Root component (Weather forecast)
    │   │   ├── app-module.ts                     # Root NgModule (App, Hello, ContosoPizza)
    │   │   └── app-routing-module.ts             # Router configuration
    │   ├── index.html
    │   ├── styles.css
    │   └── proxy.conf.js                         # Proxies /weatherforecast and /pizza
    └── package.json
```

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js & npm](https://nodejs.org/)
- SQL Server LocalDB (included with Visual Studio)
- [Visual Studio](https://visualstudio.microsoft.com/) (with **ASP.NET and web development** workload) — optional if running via CLI

## Getting Started

### 1. Install client dependencies

```powershell
cd angularwithasp.client
npm install
cd ..
```

### 2. Create / update the LocalDB database

From the repository root, apply the EF Core migrations (creates database `AngularWithASP`, table `dbo.Pizzas`, and seeds `Classic Italian` and `Veggie`):

```powershell
dotnet ef database update --project .\AngularWithASP.Server\AngularWithASP.Server.csproj
```

*(If `dotnet-ef` is not installed yet, run `dotnet tool install --global dotnet-ef` first.)*

### 3. Run the application

#### Option A: Visual Studio
1. Open `AngularWithASP.slnx` in Visual Studio.
2. Ensure **Multiple startup projects** is enabled with both `AngularWithASP.Server` and `angularwithasp.client` set to **Start** (`AngularWithASP.Server` first).
3. Press **F5** (or click **Start**).

#### Option B: Command Line (.NET CLI)
From the repository root:

```powershell
dotnet run --project .\AngularWithASP.Server\AngularWithASP.Server.csproj --launch-profile https
```

### 4. Open in Browser

- **Angular Frontend:** `https://localhost:54993`
- **ASP.NET Core API Endpoints:**
  - `https://localhost:7057/weatherforecast` (HTTP: `http://localhost:5062/weatherforecast`)
  - `https://localhost:7057/pizza`

> If your browser warns about the local self-signed HTTPS certificate, proceed to `localhost` or trust the dev certificate with `dotnet dev-certs https --trust`.

## Viewing Stored Database Records

- **Visual Studio:** **View > SQL Server Object Explorer** -> `(localdb)\MSSQLLocalDB` -> **Databases** -> `AngularWithASP` -> **Tables** -> right-click `dbo.Pizzas` -> **View Data**.
- **PowerShell (`sqlcmd`):**
  ```powershell
  sqlcmd -S "(localdb)\mssqllocaldb" -d AngularWithASP -Q "SELECT * FROM Pizzas"
  ```

## Build & Build Verification

```powershell
# Build ASP.NET Core backend + client solution
dotnet build .\AngularWithASP.Server\AngularWithASP.Server.csproj

# Build Angular production bundle
cd angularwithasp.client
npm run build
```
