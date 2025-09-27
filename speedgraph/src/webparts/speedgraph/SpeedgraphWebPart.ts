// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// import { Version } from '@microsoft/sp-core-library';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
// import * as strings from 'SpeedgraphWebPartStrings';
// import Speedgraph from './components/Speedgraph';
// import { ISpeedgraphProps } from './components/ISpeedgraphProps';

// export interface ISpeedgraphWebPartProps {
//   description: string;
// }

// export default class SpeedgraphWebPart extends BaseClientSideWebPart<ISpeedgraphWebPartProps> {

//   public render(): void {
//     const counts = {
//       Accepted: 10, // Example count values, you will replace these with the data fetched from SharePoint
//       Pending: 20,
//       Submitted: 30
//     };

//     const element: React.ReactElement<ISpeedgraphProps> = React.createElement(
//       Speedgraph,
//       {
//         description: this.properties.description, // Description from the web part properties
//         counts: counts // Counts object, replace with actual data from SharePoint
//       }
//     );

//     ReactDom.render(element, this.domElement);
//   }

//   protected onDispose(): void {
//     ReactDom.unmountComponentAtNode(this.domElement);
//   }

//   protected get dataVersion(): Version {
//     return Version.parse('1.0');
//   }

//   protected getPropertyPaneConfiguration() {
//     return {
//       pages: [
//         {
//           header: {
//             description: strings.PropertyPaneDescription
//           },
//           groups: [
//             {
//               groupName: strings.BasicGroupName,
//               groupFields: [
//                 PropertyPaneTextField('description', {
//                   label: strings.DescriptionFieldLabel
//                 })
//               ]
//             }
//           ]
//         }
//       ]
//     };
//   }
// }


import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane'; // Correctly import PropertyPaneTextField

import * as strings from 'SpeedgraphWebPartStrings';
import Speedgraph from './components/Speedgraph';
import { ISpeedgraphProps } from './components/ISpeedgraphProps';

export interface ISpeedgraphWebPartProps {
  description: string;
}

export default class SpeedgraphWebPart extends BaseClientSideWebPart<ISpeedgraphWebPartProps> {

  public render(): void {
    const counts = {
      Accepted: 10, // Example count values, replace with actual data fetched from SharePoint
      Pending: 20,
      Submitted: 30
    };

    const element: React.ReactElement<ISpeedgraphProps> = React.createElement(
      Speedgraph,
      {
        description: this.properties.description, // Description from the web part properties
        counts: counts // Counts object, replace with actual data from SharePoint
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
