declare interface IAdaptivegraphAdaptiveCardExtensionStrings {
  PropertyPaneDescription: string;
  TitleFieldLabel: string;
  Title: string;
  SubTitle: string;
  BasicGroupName: string; // ✅ Add this line
}

declare module 'AdaptivegraphAdaptiveCardExtensionStrings' {
  const strings: IAdaptivegraphAdaptiveCardExtensionStrings;
  export = strings;
}
