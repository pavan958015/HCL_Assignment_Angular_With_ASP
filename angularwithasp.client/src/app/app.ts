import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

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
  public forecasts: WeatherForecast[] | null = null;
  public errorMessage: string | null = null;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getForecasts();
  }

  getForecasts(): void {
    this.http.get<WeatherForecast[]>('/weatherforecast').subscribe({
      next: (result) => {
        this.forecasts = result;
        this.errorMessage = null;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Unable to load weather forecasts.', error);
        this.errorMessage = 'Unable to load weather forecasts. Please try again later.';
        this.cdr.markForCheck();
      },
    });
  }
}
