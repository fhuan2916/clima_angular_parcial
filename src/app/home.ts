import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from './services/clima';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],  // 👈 Importante para *ngIf
  template: `
    <h2>🏠 Home - Clima Actual</h2>
    <div *ngIf="weatherData; else cargando">
      <p>🌡️ Temperatura: {{ weatherData.temperature }} °C</p>
      <p>💨 Viento: {{ weatherData.windspeed }} km/h</p>
      <p>⏰ Hora: {{ weatherData.time }}</p>
    </div>
    <ng-template #cargando>
      <p *ngIf="!errorMessage">Cargando clima...</p>
      <p *ngIf="errorMessage">{{ errorMessage }}</p>
    </ng-template>
  `
})
export class Home implements OnInit {
  weatherData: any = null;
  errorMessage = '';
  private weatherService = inject(WeatherService);

  ngOnInit(): void {
    const lat = -16.5;
    const lon = -68.15;
    this.weatherService.getWeather(lat, lon).subscribe({
      next: data => this.weatherData = data.current_weather,
      error: err => {
        console.error(err);
        this.errorMessage = 'Error al obtener el clima';
      }
    });
  }
}
