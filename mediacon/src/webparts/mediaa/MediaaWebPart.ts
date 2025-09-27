import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'MediaaWebPartStrings';
import Mediaa from './components/Mediaa';
import { IMediaaProps } from './components/IMediaaProps';

import { sp } from '@pnp/sp/presets/all';

export interface IMediaaWebPartProps {
  description: string;
}

export default class MediaaWebPart extends BaseClientSideWebPart<IMediaaWebPartProps> {

  public onInit(): Promise<void> {
    // Initialize PnPjs with SPFx context
    sp.setup({
      spfxContext: this.context
    });
    return Promise.resolve();
  }

  public render(): void {
    const element: React.ReactElement<IMediaaProps> = React.createElement(
      Mediaa,
      {
        description: this.properties.description,
        spcontext: this.context // pass SPFx context to React component (optional, only if you want to)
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
