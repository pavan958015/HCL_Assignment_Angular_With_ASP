import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ContosoPizza } from './contoso-pizza/contoso-pizza';

export interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App implements OnInit {
  @ViewChild(ContosoPizza) pizzaComponent?: ContosoPizza;

  public forecasts: WeatherForecast[] | null = null;
  public errorMessage: string | null = null;
  public apiConnected = true;
  public lastSyncLabel = 'Just now';
  public isDarkMode = false;
  public pizzaCount = 0;

  public viewMode: 'table' | 'chart' = 'table';
  public tempUnit: 'C' | 'F' = 'C';
  public searchQuery = '';
  public sortBy: 'date-asc' | 'date-desc' | 'temp-desc' | 'temp-asc' = 'date-asc';
  public selectedForecast: WeatherForecast | null = null;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getForecasts();
  }

  get environmentHost(): string {
    return typeof window !== 'undefined' && window.location?.host
      ? window.location.host
      : 'Localhost:54993';
  }

  get displayedForecasts(): WeatherForecast[] {
    if (!this.forecasts) {
      return [];
    }

    const query = this.searchQuery.trim().toLowerCase();
    const filtered = query
      ? this.forecasts.filter(
          (f) =>
            f.date.toLowerCase().includes(query) ||
            (f.summary ?? '').toLowerCase().includes(query)
        )
      : [...this.forecasts];

    return filtered.sort((a, b) => {
      switch (this.sortBy) {
        case 'date-desc':
          return b.date.localeCompare(a.date);
        case 'date-asc':
          return a.date.localeCompare(b.date);
        case 'temp-desc':
          return b.temperatureC - a.temperatureC;
        case 'temp-asc':
          return a.temperatureC - b.temperatureC;
      }
    });
  }

  getForecasts(): void {
    this.http.get<WeatherForecast[]>('/weatherforecast').subscribe({
      next: (result) => {
        this.forecasts = result;
        this.errorMessage = null;
        this.apiConnected = true;
        this.lastSyncLabel = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        });
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Unable to load weather forecasts.', error);
        this.errorMessage = 'Unable to load weather forecasts. Please try again later.';
        this.apiConnected = false;
        this.cdr.markForCheck();
      },
    });
  }

  refreshAll(): void {
    this.getForecasts();
    this.pizzaComponent?.loadPizzas();
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('dark-theme', this.isDarkMode);
    }
  }

  toggleDateSort(): void {
    this.sortBy = this.sortBy === 'date-asc' ? 'date-desc' : 'date-asc';
  }

  onPizzaCountChange(count: number): void {
    this.pizzaCount = count;
    this.cdr.markForCheck();
  }

  getTempPercent(tempC: number): number {
    const clamped = Math.max(-20, Math.min(55, tempC));
    return Math.round(((clamped + 20) / 75) * 100);
  }

  getChartBarHeight(tempC: number): number {
    return Math.max(12, this.getTempPercent(tempC));
  }

  getTempTone(tempC: number): 'cold' | 'cool' | 'warm' | 'hot' {
    if (tempC <= 5) return 'cold';
    if (tempC <= 18) return 'cool';
    if (tempC <= 32) return 'warm';
    return 'hot';
  }

  getSummaryIcon(summary: string): string {
    const map: Record<string, string> = {
      Freezing: '❄️',
      Bracing: '🌦️',
      Chilly: '🌬️',
      Cool: '🌤️',
      Mild: '⛅',
      Warm: '☀️',
      Balmy: '🌞',
      Hot: '🔥',
      Sweltering: '🌡️',
      Scorching: '☀️',
    };
    return map[summary] ?? '🌤️';
  }

  openDetails(forecast: WeatherForecast): void {
    this.selectedForecast = forecast;
  }

  closeDetails(): void {
    this.selectedForecast = null;
  }
}
