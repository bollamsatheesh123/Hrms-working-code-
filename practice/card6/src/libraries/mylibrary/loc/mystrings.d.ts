/**
 * Interface for localized strings used in the library.
 */
declare interface IMylibraryLibraryStrings {
  PropertyPaneDescription: string;
  BasicGroupName: string;
  DescriptionFieldLabel: string;
}

/**
 * Module declaration for importing the localized strings.
 */
declare module 'MylibraryLibraryStrings' {
  const strings: IMylibraryLibraryStrings;
  export = strings;
}
