// import * as React from 'react';
// import styles from './Weather.module.scss';
// import type { IWeatherProps } from './IWeatherProps';
// import axios from 'axios';

// interface IWeatherState {
//   loading: boolean;
//   weatherData: any | null;
//   error: string | null;
// }

// export default class Weather extends React.Component<IWeatherProps, IWeatherState> {
//   constructor(props: IWeatherProps) {
//     super(props);
//     this.state = {
//       loading: true,
//       weatherData: null,
//       error: null
//     };
//   }

//   componentDidMount() {
//     this.fetchWeather();
//   }

//   async fetchWeather() {
//     const API_KEY = "9af1383b5c55597606f701049110f4e1"; // ✅ put your API key here
//     const CITY = "Hyderabad,in"; // you can later move this to webpart props

//     try {
//       const response = await axios.get(
//         `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`
//       );
//       this.setState({ weatherData: response.data, loading: false });
//     } catch (err) {
//       console.error(err);
//       this.setState({ error: "Failed to load weather data", loading: false });
//     }
//   }

//   public render(): React.ReactElement<IWeatherProps> {
//     const { loading, weatherData, error } = this.state;

//     if (loading) return <div className={styles.weather}>Loading weather...</div>;
//     if (error) return <div className={styles.weather}>{error}</div>;
//     if (!weatherData) return <div className={styles.weather}>No weather data available</div>;

//     return (
//       <section className={styles.weather}>
//         <h2>Weather Report - {weatherData.name}</h2>
//         <p><b>Temperature:</b> {weatherData.main.temp} °C</p>
//         <p><b>Condition:</b> {weatherData.weather[0].description}</p>
//         <p><b>Humidity:</b> {weatherData.main.humidity}%</p>
//         <p><b>Wind:</b> {weatherData.wind.speed} m/s</p>
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Weather.module.scss';
import type { IWeatherProps } from './IWeatherProps';
import axios from 'axios';

interface IWeatherState {
  loading: boolean;
  weatherData: any | null;
  error: string | null;
}

export default class Weather extends React.Component<IWeatherProps, IWeatherState> {
  constructor(props: IWeatherProps) {
    super(props);
    this.state = {
      loading: true,
      weatherData: null,
      error: null
    };
  }

  componentDidMount() {
    this.fetchWeather();
  }

  async fetchWeather() {
    const API_KEY = "934826d2f70c94c18e778ee269bb3e10"; // your API key
    const CITY = "Hyderabad,in";

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`
      );
      this.setState({ weatherData: response.data, loading: false });
    } catch (err) {
      console.error(err);
      this.setState({ error: "Failed to load weather data", loading: false });
    }
  }

  // ✅ Choose background image based on weather condition
  private getBackgroundImage(condition: string): string {
    switch (condition.toLowerCase()) {
      case "clear":
        return "https://media.istockphoto.com/id/1007768414/photo/blue-sky-with-bright-sun-and-clouds.jpg?s=612x612&w=0&k=20&c=MGd2-v42lNF7Ie6TtsYoKnohdCfOPFSPQt5XOz4uOy4="; // sunny
      case "clouds":
        return "https://media.istockphoto.com/id/1407807185/photo/looking-up-storm-cloud.jpg?s=612x612&w=0&k=20&c=rmD6icZY0Vz5mW_vQHuB2U_MRX3KXwRVcUaZJnBWe18="; // cloudy
      case "rain":
        return "https://media.istockphoto.com/id/2183276741/photo/dark-overcast-sky-with-heavy-rain-and-lightning-intense-weather-phenomenon.jpg?s=612x612&w=0&k=20&c=RqTTHHbV5ffEbFWb4k-tQKo2poePybsESZKJfV5xNM4="; // rainy
      case "snow":
        return "https://c.stocksy.com/a/yEXI00/z9/4417684.jpg"; // snowy
      case "thunderstorm":
        return "https://www.thoughtco.com/thmb/U66MX1ZBcRS7WEqt3dH_LWnYwd0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-673747736-5b1989c3fa6bcc003614911a.jpg"; // storm
      default:
        return "https://cdn.mos.cms.futurecdn.net/ZcS3oG3vjPb4mnVcRYGbmk-1200-80.jpg"; // default sky
    }
  }

  public render(): React.ReactElement<IWeatherProps> {
    const { loading, weatherData, error } = this.state;

    if (loading) return <div className={styles.weather}>Loading weather...</div>;
    if (error) return <div className={styles.weather}>{error}</div>;
    if (!weatherData) return <div className={styles.weather}>No weather data available</div>;

    const condition = weatherData.weather[0].main;
    const bgImage = this.getBackgroundImage(condition);

    return (
      <section
        className={styles.weather}
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <h2>🌦 Weather Report - {weatherData.name}, {weatherData.sys.country}</h2>
        <p><b>Condition:</b> {condition} ({weatherData.weather[0].description})</p>
        <p><b>Temperature:</b> {weatherData.main.temp} °C</p>
        
        <p><b>Min Temp:</b> {weatherData.main.temp_min} °C</p>
        <p><b>Max Temp:</b> {weatherData.main.temp_max} °C</p>
        <p><b>Humidity:</b> {weatherData.main.humidity}%</p>
        <p><b>Pressure:</b> {weatherData.main.pressure} hPa</p>
        <p><b>Wind Speed:</b> {weatherData.wind.speed} m/s</p>
        
        <p><b>Cloudiness:</b> {weatherData.clouds.all}%</p>
        
        <p><b>Sunrise:</b> {new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString()}</p>
        <p><b>Sunset:</b> {new Date(weatherData.sys.sunset * 1000).toLocaleTimeString()}</p>
        
      </section>
    );
  }
}
