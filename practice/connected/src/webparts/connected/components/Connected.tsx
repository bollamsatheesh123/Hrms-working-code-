import * as React from 'react';
import styles from './Connected.module.scss';
import type { IConnectedProps } from './IConnectedProps';

export interface IConnectedState {
  selectedCountry: string;
}

export default class Connected extends React.Component<IConnectedProps, IConnectedState> {
  constructor(props: IConnectedProps) {
    super(props);

    this.state = {
      selectedCountry: this.props.selectedCountry || ''
    };
  }

  private onCountryChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const newCountry = event.target.value;
    this.setState({ selectedCountry: newCountry });

    // Notify parent web part about the selected country change
    if (this.props.onCountrySelected) {
      this.props.onCountrySelected(newCountry);
    }
  };

  public render(): React.ReactElement<IConnectedProps> {
    const countries = ['USA', 'Canada', 'UK', 'Germany'];

    return (
      <section className={styles.connected}>
        <label htmlFor="countrySelect">Select Country:</label>
        <select
          id="countrySelect"
          value={this.state.selectedCountry}
          onChange={this.onCountryChange}
        >
          <option value="">-- Select --</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </section>
    );
  }
}
