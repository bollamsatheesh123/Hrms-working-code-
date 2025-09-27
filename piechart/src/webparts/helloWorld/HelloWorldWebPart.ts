// import * as React from 'react';
// import * as ReactDom from 'react-dom';
// import { Version } from '@microsoft/sp-core-library';
// import {
//   type IPropertyPaneConfiguration,
//   PropertyPaneTextField
// } from '@microsoft/sp-property-pane';
// import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
// //import { IReadonlyTheme } from '@microsoft/sp-component-base';

// import * as strings from 'HelloWorldWebPartStrings';
// import HelloWorld from './components/HelloWorld';
// import { IHelloWorldProps } from './components/IHelloWorldProps';

// export interface IHelloWorldWebPartProps {
//   description: string;
// }

// export default class HelloWorldWebPart extends BaseClientSideWebPart<IHelloWorldWebPartProps> {


//   public render(): void {
//     const element: React.ReactElement<IHelloWorldProps> = React.createElement(
//       HelloWorld,
      
//     );

//     ReactDom.render(element, this.domElement);
//   }

//   protected onInit(): Promise<void> {
//     return this._getEnvironmentMessage().then(message => {
//       this._environmentMessage = message;
//     });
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

// import * as strings from 'HelloWorldWebPartStrings';
// import HelloWorld from './components/HelloWorld';
// import { IHelloWorldProps } from './components/IHelloWorldProps';

// export interface IHelloWorldWebPartProps {
//   description: string;
//   ListName: string;
// }

// export default class HelloWorldWebPart extends BaseClientSideWebPart<IHelloWorldWebPartProps> {
//   public render(): void {
//     const element: React.ReactElement<IHelloWorldProps> = React.createElement(
//       HelloWorld,
//       {
//         context: this.context,
//         ListName: this.properties.ListName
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
//                 }),
//                 PropertyPaneTextField('ListName', {
//                   label: 'SharePoint List Name'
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

// import * as strings from 'HelloWorldWebPartStrings';
// import HelloWorld from './components/HelloWorld';
// import { IHelloWorldProps } from './components/IHelloWorldProps';

// export interface IHelloWorldWebPartProps {
//   description: string;
//   ListName: string; // Make sure this is defined
// }

// export default class HelloWorldWebPart extends BaseClientSideWebPart<IHelloWorldWebPartProps> {

//   public render(): void {
//     const element: React.ReactElement<IHelloWorldProps> = React.createElement(
//       HelloWorld,
//       {
//         context: this.context,
//         Siteurl: this.context.pageContext.web.absoluteUrl, // ✅ Fix: add this line
//         ListName: this.properties.ListName
//       }
//     );

//     ReactDom.render(element, this.domElement);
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
//                 }),
//                 PropertyPaneTextField('ListName', {
//                   label: 'List Name'
//                 })
//               ]
//             }
//           ]
//         }
//       ]
//     };
//   }
// }


// // HelloWorldWebPart.ts
// import * as React from "react";
// import * as ReactDom from "react-dom";
// import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";
// import { IHelloWorldProps } from "./components/IHelloWorldProps";
// import HelloWorld from "./components/HelloWorld";
// import { Version } from "@microsoft/sp-core-library";
// import { IPropertyPaneConfiguration, PropertyPaneTextField } from "@microsoft/sp-property-pane";
// import * as strings from "HelloWorldWebPartStrings";

// export interface IHelloWorldWebPartProps {
//   description: string;
//   ListName: string; // The name of the list for your data
// }

// export default class HelloWorldWebPart extends BaseClientSideWebPart<IHelloWorldWebPartProps> {
//   public render(): void {
//     const element: React.ReactElement<IHelloWorldProps> = React.createElement(HelloWorld, {
//       description: this.properties.description,
//       context: this.context,
//       ListName: this.properties.ListName
//     });

//     ReactDom.render(element, this.domElement);
//   }

//   protected onDispose(): void {
//     ReactDom.unmountComponentAtNode(this.domElement);
//   }

//   protected get dataVersion(): Version {
//     return Version.parse("1.0");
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
//                 PropertyPaneTextField("description", {
//                   label: strings.DescriptionFieldLabel
//                 }),
//                 PropertyPaneTextField("ListName", {
//                   label: "Enter the name of your SharePoint list"
//                 })
//               ]
//             }
//           ]
//         }
//       ]
//     };
//   }
// }


// src/webparts/helloWorld/HelloWorldWebPart.ts
import * as React from "react";
import * as ReactDom from "react-dom";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";
import { IHelloWorldProps } from "./components/IHelloWorldProps";
import HelloWorld from "./components/HelloWorld";
import { Version } from "@microsoft/sp-core-library";
import { IPropertyPaneConfiguration, PropertyPaneTextField } from "@microsoft/sp-property-pane";
import * as strings from "HelloWorldWebPartStrings";

export interface IHelloWorldWebPartProps {
  description: string;
  ListName: string;
}

export default class HelloWorldWebPart extends BaseClientSideWebPart<IHelloWorldWebPartProps> {
  public render(): void {
    const element: React.ReactElement<IHelloWorldProps> = React.createElement(HelloWorld, {
      description: this.properties.description,
      context: this.context,
      ListName: this.properties.ListName
    });

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse("1.0");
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
                PropertyPaneTextField("description", {
                  label: strings.DescriptionFieldLabel
                }),
                PropertyPaneTextField("ListName", {
                  label: "Enter the name of your SharePoint list"
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
