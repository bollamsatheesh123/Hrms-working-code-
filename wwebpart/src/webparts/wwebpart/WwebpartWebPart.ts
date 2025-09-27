// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// //import { Version } from '@microsoft/sp-core-library';
// import {
//   type IPropertyPaneConfiguration,
//   PropertyPaneTextField
// } from '@microsoft/sp-property-pane';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
// //import { IReadonlyTheme } from '@microsoft/sp-component-base';

// import * as strings from 'WwebpartWebPartStrings';
// import Wwebpart from './components/Wwebpart';
// import { IWwebpartProps } from './components/IWwebpartProps';

// export interface IWwebpartWebPartProps {
//   description: string;
// }

// export default class WwebpartWebPart extends BaseClientSideWebPart<IWwebpartWebPartProps> {


//   public render(): void {
//     const element: React.ReactElement<IWwebpartProps> = React.createElement(
//       Wwebpart,
      
//     );

//     ReactDom.render(element, this.domElement);
//   }

//   protected onInit(): Promise<void> {
//     return this._getEnvironmentMessage().then(message => {
//       this._environmentMessage = message;
//     });
//   }



  


//   protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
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
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IWwebpartProps } from './components/IWwebpartProps';
import Wwebpart from './components/Wwebpart';
import { PropertyPaneTextField } from '@microsoft/sp-property-pane';

export interface IWwebpartWebPartProps {
  description: string;
}

export default class WwebpartWebPart extends BaseClientSideWebPart<IWwebpartWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IWwebpartProps> = React.createElement(
      Wwebpart,
      {
        context: this.context,   // Pass the context to the Wwebpart
        Siteurl: this.context.pageContext.web.absoluteUrl,  // Pass site URL
        ListName: 'StatusList',  // List name for fetching tasks
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected getPropertyPaneConfiguration() {
    return {
      pages: [
        {
          header: {
            description: 'Task Status WebPart'
          },
          groups: [
            {
              groupName: 'Basic Settings',
              groupFields: [
                PropertyPaneTextField('description', {
                  label: 'Description'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
