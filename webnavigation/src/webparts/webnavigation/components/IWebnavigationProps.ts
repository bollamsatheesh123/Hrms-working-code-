// export interface IWebnavigationProps {
//   description: string;
// }


export interface IWebnavigationProps {
  description: string;
  dropdownOptions: {
    [key: string]: string[];  // key is tab name, value is array of options
  };
}
