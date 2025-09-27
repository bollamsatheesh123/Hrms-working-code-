import * as React from 'react';
import { IConnectableProps } from './IConnectableProps';
import { IDynamicDataCallables, IDynamicDataPropertyDefinition } from '@microsoft/sp-dynamic-data';

interface IConnectableState {
  selectedValue: string;
}

export default class Connectable extends React.Component<IConnectableProps, IConnectableState> implements IDynamicDataCallables {

  constructor(props: IConnectableProps) {
    super(props);
    this.state = {
      selectedValue: ''
    };
  }

  public componentDidMount(): void {
    // Access dynamicDataSourceManager from context
    this.props.context.dynamicDataSourceManager.initializeSource(this);
  }

  public getPropertyDefinitions(): ReadonlyArray<IDynamicDataPropertyDefinition> {
    return [
      {
        id: 'selectedValue',
        title: 'Selected Value'
      }
    ];
  }

  public getPropertyValue(propertyId: string): string {
    if (propertyId === 'selectedValue') {
      return this.state.selectedValue;
    }
    throw new Error(`Property ID "${propertyId}" is not defined.`);
  }

  private _onDropdownChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const selectedValue = event.target.value;
    this.setState({ selectedValue }, () => {
      // Access dynamicDataSourceManager from context
      this.props.context.dynamicDataSourceManager.notifyPropertyChanged('selectedValue');
    });
  }

  public render(): React.ReactElement<IConnectableProps> {
    return (
      <section>
        <h3>Sender Web Part</h3>
        <label htmlFor="itemSelect">Choose a value:</label>
        <select id="itemSelect" onChange={this._onDropdownChange} value={this.state.selectedValue}>
          <option value="">-- Select --</option>
          <option value="Apple">Apple</option>
          <option value="Banana">Banana</option>
          <option value="Cherry">Cherry</option>
        </select>
        <p>Selected: <strong>{this.state.selectedValue || 'None'}</strong></p>
      </section>
    );
  }
}
