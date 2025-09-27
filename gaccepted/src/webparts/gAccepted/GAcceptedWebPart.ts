import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import { sp } from '@pnp/sp/presets/all';

import * as strings from 'GAcceptedWebPartStrings';
import GAccepted from './components/GAccepted';
import { IGAcceptedProps } from './components/IGAcceptedProps';

export interface IGAcceptedWebPartProps {
  description: string;
}

export default class GAcceptedWebPart extends BaseClientSideWebPart<IGAcceptedWebPartProps> {

  private _acceptedCount: number = 0;
  private _totalCount: number = 0;

  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      sp.setup({
        spfxContext: this.context
      });

      return this._loadStatusCounts();
    });
  }

  private async _loadStatusCounts(): Promise<void> {
    try {
      const items = await sp.web.lists.getByTitle('StatusList').items.select('Status').get();
      this._totalCount = items.length;
      this._acceptedCount = items.filter(i => i.Status === 'ACCEPTED').length;
    } catch (error) {
      console.error('Error loading list items:', error);
      this._totalCount = 0;
      this._acceptedCount = 0;
    }
    // After data is loaded, render the web part with updated props
    this.render();
  }

  public render(): void {
    const element: React.ReactElement<IGAcceptedProps> = React.createElement(
      GAccepted,
      {
        acceptedCount: this._acceptedCount,
        totalCount: this._totalCount
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
