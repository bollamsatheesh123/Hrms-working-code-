import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'VoteopinionWebPartStrings';
import Voteopinion from './components/Voteopinion';
import { IVoteopinionProps } from './components/IVoteopinionProps';

export interface IVoteopinionWebPartProps {
  description: string;
}

export default class VoteopinionWebPart extends BaseClientSideWebPart<IVoteopinionWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IVoteopinionProps> = React.createElement(
      Voteopinion,
      {
        context: this.context  // <-- Pass context here!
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
