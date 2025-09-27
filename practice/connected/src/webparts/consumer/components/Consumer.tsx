import * as React from 'react';
import { IConsumerProps } from './IConsumerProps';

const Consumer: React.FC<IConsumerProps> = ({ selectedCountry }) => {
  // For demo: show the selected country or a placeholder message
  return (
    <section>
      <h3>Selected Country Details</h3>
      {selectedCountry ? (
        <p>You selected: <strong>{selectedCountry}</strong></p>
      ) : (
        <p>No country selected.</p>
      )}
    </section>
  );
};

export default Consumer;
