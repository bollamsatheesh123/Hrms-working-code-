import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'VideoplayerWebPartStrings';
import Videoplayer from './components/Videoplayer';
import { IVideoplayerProps } from './components/IVideoplayerProps';

export interface IVideoplayerWebPartProps {
  description: string;
  videoUrl: string;  // <-- Add videoUrl property here
}

export default class VideoplayerWebPart extends BaseClientSideWebPart<IVideoplayerWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IVideoplayerProps> = React.createElement(
      Videoplayer,
      {
        videoUrl: this.properties.videoUrl  // <-- Pass videoUrl to React component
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
                }),
                PropertyPaneTextField('videoUrl', {
                  label: 'Video URL',  // Label for the video URL input
                  multiline: false
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
