declare interface IHelloWorldAdaptiveCardExtensionStrings {
  PropertyPaneDescription: string;
  TitleFieldLabel: string;
  Title: string;
  SubTitle: string;
}

declare module 'HelloWorldAdaptiveCardExtensionStrings' {
  const strings: IHelloWorldAdaptiveCardExtensionStrings;
  export = strings;
}
