import * as React from 'react';
import styles from './Weather.module.scss';
import type { IWeatherProps } from './IWeatherProps';
import axios from 'axios';

interface IWeatherState {
  loading: boolean;
  error: string;
  city: string;
  temp: number;
  description: string;
}

export default class Weather extends React.Component<IWeatherProps, IWeatherState> {
  private apiKey: string;

  constructor(props: IWeatherProps) {
    super(props);
    this.apiKey = props.apiKey;
    this.state = {
      loading: true,
      error: '',
      city: '',
      temp: 0,
      description: ''
    };
  }

  public componentDidMount(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => this.fetchWeatherData(position),
        error => {
          console.warn('Geolocation error:', error);
          this.setState({
            error: 'Location access denied or unavailable. Showing weather for Hyderabad as fallback.',
            loading: false
          });
          this.fetchWeatherDataFallback();
        }
      );
    } else {
      this.setState({
        error: 'Geolocation not supported. Showing weather for Hyderabad as fallback.',
        loading: false
      });
      this.fetchWeatherDataFallback();
    }
  }

  private async fetchWeatherData(position: GeolocationPosition): Promise<void> {
    const { latitude, longitude } = position.coords;

    try {
      if (!this.apiKey) {
        throw new Error('API Key not set');
      }
      const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${latitude},${longitude}?unitGroup=metric&key=${this.apiKey}&contentType=json`;

      const response = await axios.get(url);

      const data = response.data;
      if (!data || !data.currentConditions) {
        throw new Error('Invalid API response');
      }

      const current = data.currentConditions;

      this.setState({
        city: data.address,
        temp: current.temp,
        description: current.conditions,
        loading: false,
        error: ''
      });
    } catch (error: any) {
      console.error('Weather API error:', error);
      this.setState({
        error: 'Failed to fetch weather data.',
        loading: false
      });
    }
  }

  private async fetchWeatherDataFallback(): Promise<void> {
    // Hyderabad fallback coordinates
    const fallbackLat = 17.3850;
    const fallbackLon = 78.4867;
    await this.fetchWeatherData({
      coords: { latitude: fallbackLat, longitude: fallbackLon, accuracy: 0, altitude: null, altitudeAccuracy: null, heading: null, speed: null }
    } as GeolocationPosition);
  }

  public render(): React.ReactElement<IWeatherProps> {
    const { loading, error, city, temp, description } = this.state;

    return (
      <section className={styles.weatherContainer}>
        {loading && !error && <p>Loading weather...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!loading && !error && (
          <div className={styles.weatherCard}>
            <h3>{city}</h3>
            <p>{temp} °C</p>
            <p>{description}</p>
          </div>
        )}
      </section>
    );
  }
}
