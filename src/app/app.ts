import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherService } from '././services/clima';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  weatherData: any = null;
  errorMessage = '';
  private weatherService = inject(WeatherService);

  ngOnInit(): void {
    const lat = -16.5;  // La Paz
    const lon = -68.15;

    this.weatherService.getWeather(lat, lon).subscribe({
      next: (data) => {
        console.log('✅ Datos recibidos:', data);
        this.weatherData = data.current_weather;
      },
      error: (err) => {
        console.error('❌ Error al obtener el clima:', err);
        this.errorMessage = 'Error al obtener el clima';
      }
    });
  }
}
