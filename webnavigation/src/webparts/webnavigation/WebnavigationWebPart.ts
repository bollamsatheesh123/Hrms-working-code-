// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// import { Version } from '@microsoft/sp-core-library';
// import {
//   type IPropertyPaneConfiguration,
//   PropertyPaneTextField
// } from '@microsoft/sp-property-pane';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';


// import * as strings from 'WebnavigationWebPartStrings';
// import Webnavigation from './components/Webnavigation';
// import { IWebnavigationProps } from './components/IWebnavigationProps';

// export interface IWebnavigationWebPartProps {
//   description: string;
// }

// export default class WebnavigationWebPart extends BaseClientSideWebPart<IWebnavigationWebPartProps> {


//   public render(): void {
//     const element: React.ReactElement<IWebnavigationProps> = React.createElement(
//       Webnavigation,
      
//     );

//     ReactDom.render(element, this.domElement);
//   }




  

//   protected onDispose(): void {
//     ReactDom.unmountComponentAtNode(this.domElement);
//   }

//   protected get dataVersion(): Version {
//     return Version.parse('1.0');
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




// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// import { Version } from '@microsoft/sp-core-library';
// import {
//   IPropertyPaneConfiguration,
//   PropertyPaneTextField
// } from '@microsoft/sp-property-pane';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

// import * as strings from 'WebnavigationWebPartStrings';
// import Webnavigation from './components/Webnavigation';
// import { IWebnavigationProps } from './components/IWebnavigationProps';

// export interface IWebnavigationWebPartProps {
//   description: string;
// }

// export default class WebnavigationWebPart extends BaseClientSideWebPart<IWebnavigationWebPartProps> {

//   public render(): void {
//     const element: React.ReactElement<IWebnavigationProps> = React.createElement(
//       Webnavigation,
//       {
//         description: this.properties.description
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
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'WebnavigationWebPartStrings';
import Webnavigation from './components/Webnavigation';
import { IWebnavigationProps } from './components/IWebnavigationProps';

export interface IWebnavigationWebPartProps {
  description: string;
}

export default class WebnavigationWebPart extends BaseClientSideWebPart<IWebnavigationWebPartProps> {

  public render(): void {
    const dropdownOptions = {
      Employee: ['Profile', 'Attendance', 'Payroll'],
      Holidays: ['Public Holidays', 'Company Holidays'],
      Documents: ['Policies', 'Reports', 'Forms'],
      Files: ['Upload', 'Download', 'Manage']
    };

    const element: React.ReactElement<IWebnavigationProps> = React.createElement(
      Webnavigation,
      {
        description: this.properties.description,
        dropdownOptions: dropdownOptions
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
