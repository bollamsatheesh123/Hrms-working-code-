export interface IConnectedProps {
  selectedCountry: string;
  onCountrySelected: (country: string) => void;
  description?: string;
}
