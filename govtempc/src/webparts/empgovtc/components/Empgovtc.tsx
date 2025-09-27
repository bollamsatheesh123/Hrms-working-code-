// import * as React from 'react';
// import styles from './Empgovtc.module.scss';
// import type { IEmpgovtcProps } from './IEmpgovtcProps';


// export default class Empgovtc extends React.Component<IEmpgovtcProps> {
//   public render(): React.ReactElement<IEmpgovtcProps> {
//     const {
//     } = this.props;

//     return (
//       <section >

//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Empgovtc.module.scss';
import type { IEmpgovtcProps } from './IEmpgovtcProps';
import axios from 'axios';

interface IWeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
  }[];
  wind: {
    speed: number;
  };
}

interface IEmpgovtcState {
  weatherData: IWeatherData | null;
  error: string | null;
}

export default class Empgovtc extends React.Component<IEmpgovtcProps, IEmpgovtcState> {
  constructor(props: IEmpgovtcProps) {
    super(props);
    this.state = {
      weatherData: null,
      error: null
    };
  }

  public componentDidMount(): void {
    this.fetchWeatherData();
  }

  private async fetchWeatherData(): Promise<void> {
    const { location = 'Hyderabad', apiKey = 'YOUR_API_KEY' } = this.props;

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`
      );
      this.setState({ weatherData: response.data });
    } catch (error) {
      this.setState({ error: 'Failed to load weather data' });
    }
  }

  public render(): React.ReactElement<IEmpgovtcProps> {
    const { weatherData, error } = this.state;

    return (
      <section className={styles.empgovtc}>
        <h3>Real-Time Weather Report</h3>
        {error && <p>{error}</p>}
        {!weatherData && !error && <p>Loading weather data...</p>}
        {weatherData && (
          <div className={styles.weatherCard}>
            <p><strong>Location:</strong> {weatherData.name}</p>
            <p><strong>Temperature:</strong> {weatherData.main.temp} °C</p>
            <p><strong>Humidity:</strong> {weatherData.main.humidity}%</p>
            <p><strong>Weather:</strong> {weatherData.weather[0].description}</p>
            <p><strong>Wind Speed:</strong> {weatherData.wind.speed} m/s</p>
          </div>
        )}
      </section>
    );
  }
}
