

// only upload function not correct

// import * as React from 'react';
// import styles from './Mainsalarys.module.scss';
// import { IMainsalarysProps } from './IMainsalarysProps';
// import { sp } from "@pnp/sp/presets/all";

// export interface IDocumentItem {
//   ID: number;
//   Name: string;
//   Modified: string;
//   ModifiedBy: string;
//   Created: string;
//   CreatedBy: string;
//   FileRef: string;
//   Department?: string;
//   FileSize?: string;
//   ItemChildCount?: number;
// }

// interface IUploadingFile {
//   name: string;
//   size: number;
//   progress: number;
//   status: 'uploading' | 'done' | 'error';
// }

// interface IState {
//   filters: {
//     ID: string;
//     Name: string;
//     Department: string;
//     FileSize: string;
//     ItemChildCount: string;
//     Modified: string;
//     ModifiedBy: string;
//     Created: string;
//     CreatedBy: string;
//   };
//   items: IDocumentItem[];
//   modalFile: IDocumentItem | null;
//   uploadingFiles: IUploadingFile[];
// }

// export default class Mainsalarys extends React.Component<IMainsalarysProps, IState> {
//   constructor(props: IMainsalarysProps) {
//     super(props);
//     this.state = {
//       filters: {
//         ID: '',
//         Name: '',
//         Department: '',
//         FileSize: '',
//         ItemChildCount: '',
//         Modified: '',
//         ModifiedBy: '',
//         Created: '',
//         CreatedBy: ''
//       },
//       items: [],
//       modalFile: null,
//       uploadingFiles: []
//     };
//   }

//   /** Load items from Document Library */
//   private loadItems = async (): Promise<void> => {
//     try {
//       const listItems = await sp.web.lists.getByTitle("Documents").items
//         .select(
//           "ID",
//           "FileLeafRef",
//           "FileRef",
//           "Modified",
//           "Editor/Title",
//           "Created",
//           "Author/Title",
//           "Department",
//           "File/Length",
//           "Folder/ItemCount"
//         )
//         .expand("Editor", "Author", "File", "Folder")();

//       const updatedItems: IDocumentItem[] = listItems.map((item: any) => ({
//         ID: item.ID,
//         Name: item.FileLeafRef,
//         FileRef: item.FileRef,
//         Modified: item.Modified,
//         ModifiedBy: item.Editor?.Title || '',
//         Created: item.Created,
//         CreatedBy: item.Author?.Title || '',
//         Department: item.Department || '',
//         FileSize: item.File?.Length ? this.formatFileSize(item.File.Length) : '0 B',
//         ItemChildCount: item.Folder?.ItemCount ?? 0
//       }));

//       this.setState({ items: updatedItems });
//     } catch (error) {
//       console.error("Error loading items:", error);
//     }
//   };

//   /** Format file size */
//   private formatFileSize = (bytes: number): string => {
//     if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + " MB";
//     if (bytes >= 1024) return (bytes / 1024).toFixed(2) + " KB";
//     return bytes + " B";
//   };

//   /** Handle file upload with progress */
//   private handleFileUpload = async (files: FileList | null) => {
//     if (!files || files.length === 0) return;

//     const fileArray = Array.from(files);

//     // Initialize uploading files
//     const uploadingFiles: IUploadingFile[] = fileArray.map(f => ({
//       name: f.name,
//       size: f.size,
//       progress: 0,
//       status: 'uploading'
//     }));
//     this.setState({ uploadingFiles });

//     for (let i = 0; i < fileArray.length; i++) {
//       const file = fileArray[i];
//       try {
//         await sp.web.getFolderByServerRelativeUrl("Documents").files.addChunked(
//           file.name,
//           file,
//            (data: any) => {
//             // update progress
//             this.setState(prev => {
//               const filesCopy = [...prev.uploadingFiles];
//               const index = filesCopy.findIndex(f => f.name === file.name);
//               if (index > -1) filesCopy[index].progress = data.progress;
//               return { uploadingFiles: filesCopy };
//             });
//           },
//           true // overwrite
//         );

//         // mark done
//         this.setState(prev => {
//           const filesCopy = [...prev.uploadingFiles];
//           const index = filesCopy.findIndex(f => f.name === file.name);
//           if (index > -1) filesCopy[index].status = 'done';
//           return { uploadingFiles: filesCopy };
//         });
//       } catch (error) {
//         console.error(`Error uploading ${file.name}:`, error);
//         this.setState(prev => {
//           const filesCopy = [...prev.uploadingFiles];
//           const index = filesCopy.findIndex(f => f.name === file.name);
//           if (index > -1) filesCopy[index].status = 'error';
//           return { uploadingFiles: filesCopy };
//         });
//       }
//     }

//     await this.loadItems();
//   };

//   private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     this.handleFileUpload(e.target.files);
//     e.target.value = "";
//   };

//   private handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     this.handleFileUpload(e.dataTransfer.files);
//   };

//   private handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//   };

//   private handleFilterChange = (field: keyof IState['filters'], value: string) => {
//     this.setState(prev => ({
//       filters: { ...prev.filters, [field]: value }
//     }));
//   };

//   public async componentDidMount(): Promise<void> {
//     await this.loadItems();
//   }

//   public render(): React.ReactElement<IMainsalarysProps> {
//     const { filters, items, modalFile, uploadingFiles } = this.state;

//     const filteredItems = items.filter(item =>
//       item.ID.toString().includes(filters.ID) &&
//       item.Name.toLowerCase().includes(filters.Name.toLowerCase()) &&
//       (item.Department || '').toLowerCase().includes(filters.Department.toLowerCase()) &&
//       (item.FileSize || '').toLowerCase().includes(filters.FileSize.toLowerCase()) &&
//       item.ItemChildCount?.toString().includes(filters.ItemChildCount) &&
//       item.Modified.toLowerCase().includes(filters.Modified.toLowerCase()) &&
//       item.ModifiedBy.toLowerCase().includes(filters.ModifiedBy.toLowerCase()) &&
//       item.Created.toLowerCase().includes(filters.Created.toLowerCase()) &&
//       item.CreatedBy.toLowerCase().includes(filters.CreatedBy.toLowerCase())
//     );

//     return (
//       <section className={styles.mainsalarys}>
//         {/* Upload Section */}
//         <div 
//           className={styles.uploadSection}
//           onDrop={this.handleDrop}
//           onDragOver={this.handleDragOver}
//         >
//           <label className={styles.uploadBtn}>
//             <input
//               type="file"
//               multiple
//               style={{ display: "none" }}
//               onChange={this.handleInputChange}
//             />
//             <span>📤 Upload Files (or Drag & Drop)</span>
//           </label>

//           {/* Upload Progress Bars */}
//           {uploadingFiles.length > 0 && (
//             <div className={styles.uploadProgressContainer}>
//               {uploadingFiles.map(file => (
//                 <div key={file.name} className={styles.uploadProgress}>
//                   <div className={styles.uploadFileName}>
//                     {file.name} ({this.formatFileSize(file.size)}) {file.status === 'done' && '✅'} {file.status === 'error' && '❌'}
//                   </div>
//                   <div className={styles.progressBar}>
//                     <div
//                       className={styles.progressFill}
//                       style={{ width: `${file.progress}%` }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Scrollable Table */}
//         <div className={styles.tableContainer}>
//           <table className={styles.table}>
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>Department</th>
//                 <th>File Size</th>
//                 <th>Item Child Count</th>
//                 <th>Modified</th>
//                 <th>Modified By</th>
//                 <th>Created</th>
//                 <th>Created By</th>
//               </tr>
//               <tr className={styles.filterRow}>
//                 {Object.keys(filters).map(key => (
//                   <th key={key}>
//                     <input
//                       type="text"
//                       placeholder={`Search ${key}`}
//                       value={filters[key as keyof IState['filters']]}
//                       onChange={e =>
//                         this.handleFilterChange(key as keyof IState['filters'], e.target.value)
//                       }
//                     />
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {filteredItems.map(item => (
//                 <tr key={item.ID}>
//                   <td>{item.ID}</td>
//                   <td>
//                     <span
//                       className={styles.fileLink}
//                       onClick={() => this.setState({ modalFile: item })}
//                     >
//                       {item.Name}
//                     </span>
//                   </td>
//                   <td>{item.Department}</td>
//                   <td>{item.FileSize}</td>
//                   <td>{item.ItemChildCount}</td>
//                   <td>{new Date(item.Modified).toLocaleString()}</td>
//                   <td>{item.ModifiedBy}</td>
//                   <td>{new Date(item.Created).toLocaleString()}</td>
//                   <td>{item.CreatedBy}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Modal Viewer */}
//         {modalFile && (
//           <div className={styles.modalOverlay}>
//             <div className={styles.modalContent}>
//               <button
//                 className={styles.closeBtn}
//                 onClick={() => this.setState({ modalFile: null })}
//               >
//                 ✖
//               </button>
//               {modalFile.Name.toLowerCase().endsWith('.pdf') ? (
//                 <iframe
//                   src={modalFile.FileRef}
//                   width="100%"
//                   height="600px"
//                   title={modalFile.Name}
//                 />
//               ) : (
//                 <iframe
//                   src={`${modalFile.FileRef}?web=1`}
//                   width="100%"
//                   height="600px"
//                   title={modalFile.Name}
//                 />
//               )}
//             </div>
//           </div>
//         )}
//       </section>
//     );
//   }
// }

//updated by chatgpt for upload 

import * as React from 'react';
import styles from './Mainsalarys.module.scss';
import { IMainsalarysProps } from './IMainsalarysProps';
import { sp } from "@pnp/sp/presets/all";

export interface IDocumentItem {
  ID: number;
  Name: string;
  Modified: string;
  ModifiedBy: string;
  Created: string;
  CreatedBy: string;
  FileRef: string;
  Department?: string;
  FileSize?: string;
  ItemChildCount?: number;
}

interface IUploadingFile {
  name: string;
  size: number;
  progress: number;
  status: 'uploading' | 'done' | 'error';
}

interface IState {
  filters: {
    ID: string;
    Name: string;
    Department: string;
    FileSize: string;
    ItemChildCount: string;
    Modified: string;
    ModifiedBy: string;
    Created: string;
    CreatedBy: string;
  };
  items: IDocumentItem[];
  modalFile: IDocumentItem | null;
  uploadingFiles: IUploadingFile[];
}

export default class Mainsalarys extends React.Component<IMainsalarysProps, IState> {
  constructor(props: IMainsalarysProps) {
    super(props);
    this.state = {
      filters: {
        ID: '',
        Name: '',
        Department: '',
        FileSize: '',
        ItemChildCount: '',
        Modified: '',
        ModifiedBy: '',
        Created: '',
        CreatedBy: ''
      },
      items: [],
      modalFile: null,
      uploadingFiles: []
    };
  }

  /** Load items from Document Library */
  private loadItems = async (): Promise<void> => {
    try {
      const listItems = await sp.web.lists.getByTitle("Employeesdocuments").items
        .select(
          "ID",
          "FileLeafRef",
          "FileRef",
          "Modified",
          "Editor/Title",
          "Created",
          "Author/Title",
          "Department",
          "File/Length",
          "Folder/ItemCount"
        )
        .expand("Editor", "Author", "File", "Folder")();

      const updatedItems: IDocumentItem[] = listItems.map((item: any) => ({
        ID: item.ID,
        Name: item.FileLeafRef,
        FileRef: item.FileRef,
        Modified: item.Modified,
        ModifiedBy: item.Editor?.Title || '',
        Created: item.Created,
        CreatedBy: item.Author?.Title || '',
        Department: item.Department || '',
        FileSize: item.File?.Length ? this.formatFileSize(item.File.Length) : '0 B',
        ItemChildCount: item.Folder?.ItemCount ?? 0
      }));

      this.setState({ items: updatedItems });
    } catch (error) {
      console.error("Error loading items:", error);
    }
  };

  /** Format file size */
  private formatFileSize = (bytes: number): string => {
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    if (bytes >= 1024) return (bytes / 1024).toFixed(2) + " KB";
    return bytes + " B";
  };

  /** Success Upload Function */
  private handleFileUpload = async (file: File): Promise<void> => {
    if (!file) return;

    this.setState({ uploadingFiles: [{ name: file.name, size: file.size, progress: 0, status: 'uploading' }] });

    try {
      const folderUrl = `${this.props.spContext.pageContext.web.serverRelativeUrl}/Documents`;

      await sp.web.getFolderByServerRelativeUrl(folderUrl).files.add(file.name, file, true);
      alert("File uploaded successfully.");

      // Refresh document list
      await this.loadItems();

      // Update upload status
      this.setState({ uploadingFiles: [{ name: file.name, size: file.size, progress: 100, status: 'done' }] });
    } catch (error: any) {
      console.error("Upload error:", error);
      alert(`Upload failed: ${error.message || JSON.stringify(error)}`);
      this.setState({ uploadingFiles: [{ name: file.name, size: file.size, progress: 0, status: 'error' }] });
    }
  };

  /** File input change handler */
  private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      this.handleFileUpload(files[0]);
    }
    e.target.value = "";
  };

  /** Drag & drop handlers */
  private handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      this.handleFileUpload(files[0]);
    }
  };

  private handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  private handleFilterChange = (field: keyof IState['filters'], value: string) => {
    this.setState(prev => ({
      filters: { ...prev.filters, [field]: value }
    }));
  };

  public async componentDidMount(): Promise<void> {
    await this.loadItems();
  }

  public render(): React.ReactElement<IMainsalarysProps> {
    const { filters, items, modalFile, uploadingFiles } = this.state;

    const filteredItems = items.filter(item =>
      item.ID.toString().includes(filters.ID) &&
      item.Name.toLowerCase().includes(filters.Name.toLowerCase()) &&
      (item.Department || '').toLowerCase().includes(filters.Department.toLowerCase()) &&
      (item.FileSize || '').toLowerCase().includes(filters.FileSize.toLowerCase()) &&
      item.ItemChildCount?.toString().includes(filters.ItemChildCount) &&
      item.Modified.toLowerCase().includes(filters.Modified.toLowerCase()) &&
      item.ModifiedBy.toLowerCase().includes(filters.ModifiedBy.toLowerCase()) &&
      item.Created.toLowerCase().includes(filters.Created.toLowerCase()) &&
      item.CreatedBy.toLowerCase().includes(filters.CreatedBy.toLowerCase())
    );

    return (
      <section className={styles.mainsalarys}>
        {/* Upload Section */}
        <div 
          className={styles.uploadSection}
          onDrop={this.handleDrop}
          onDragOver={this.handleDragOver}
        >
          <label className={styles.uploadBtn}>
            <input
              type="file"
              multiple
              style={{ display: "none" }}
              onChange={this.handleInputChange}
            />
            <span>📤 Upload Files (or Drag & Drop)</span>
          </label>

          {/* Upload Progress Bars */}
          {uploadingFiles.length > 0 && (
            <div className={styles.uploadProgressContainer}>
              {uploadingFiles.map(file => (
                <div key={file.name} className={styles.uploadProgress}>
                  <div className={styles.uploadFileName}>
                    {file.name} ({this.formatFileSize(file.size)}) {file.status === 'done' && '✅'} {file.status === 'error' && '❌'}
                  </div>
                  <div className={styles.progressBar}>
                    <div
                      className={styles.progressFill}
                      style={{ width: `${file.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Scrollable Table */}
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>File Size</th>
                <th>Item Child Count</th>
                <th>Modified</th>
                <th>Modified By</th>
                <th>Created</th>
                <th>Created By</th>
              </tr>
              <tr className={styles.filterRow}>
                {Object.keys(filters).map(key => (
                  <th key={key}>
                    <input
                      type="text"
                      placeholder={`Search ${key}`}
                      value={filters[key as keyof IState['filters']]}
                      onChange={e =>
                        this.handleFilterChange(key as keyof IState['filters'], e.target.value)
                      }
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => (
                <tr key={item.ID}>
                  <td>{item.ID}</td>
                  <td>
                    <span
                      className={styles.fileLink}
                      onClick={() => this.setState({ modalFile: item })}
                    >
                      {item.Name}
                    </span>
                  </td>
                  <td>{item.Department}</td>
                  <td>{item.FileSize}</td>
                  <td>{item.ItemChildCount}</td>
                  <td>{new Date(item.Modified).toLocaleString()}</td>
                  <td>{item.ModifiedBy}</td>
                  <td>{new Date(item.Created).toLocaleString()}</td>
                  <td>{item.CreatedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Viewer */}
        {modalFile && (
          <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
              <button
                className={styles.closeBtn}
                onClick={() => this.setState({ modalFile: null })}
              >
                ✖
              </button>
              {modalFile.Name.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  src={modalFile.FileRef}
                  width="100%"
                  height="600px"
                  title={modalFile.Name}
                />
              ) : (
                <iframe
                  src={`${modalFile.FileRef}?web=1`}
                  width="100%"
                  height="600px"
                  title={modalFile.Name}
                />
              )}
            </div>
          </div>
        )}
      </section>
    );
  }
}




// import * as React from 'react';
// import styles from './Mainsalarys.module.scss';
// import type { IMainsalarysProps } from './IMainsalarysProps';
// import { sp } from "@pnp/sp/presets/all";

// export interface IDocumentItem {
//   ID: string; // Use UniqueId for library files
//   Name: string;
//   Modified: string;
//   ModifiedBy: string;
//   Created: string;
//   CreatedBy: string;
//   FileRef: string; // file URL
// }

// interface IState {
//   filters: {
//     ID: string;
//     Name: string;
//     Modified: string;
//     ModifiedBy: string;
//     Created: string;
//     CreatedBy: string;
//   };
//   items: IDocumentItem[];
// }

// export default class Mainsalarys extends React.Component<IMainsalarysProps, IState> {
//   private libraryName: string = "Documents"; // Your library name

//   constructor(props: IMainsalarysProps) {
//     super(props);
//     this.state = {
//       filters: {
//         ID: '',
//         Name: '',
//         Modified: '',
//         ModifiedBy: '',
//         Created: '',
//         CreatedBy: ''
//       },
//       items: []
//     };
//   }

//   public async componentDidMount() {
//     await this.loadDocuments();
//   }

//   private async loadDocuments() {
//     try {
//       const folder = sp.web.getFolderByServerRelativeUrl(this.libraryName);
//       const files: any[] = await folder.files
//         .select("Name,UniqueId,ServerRelativeUrl,TimeCreated,TimeLastModified,Author/Title,ModifiedBy/Title")
//         .expand("Author,ModifiedBy")();

//       const mapped: IDocumentItem[] = files.map(f => ({
//         ID: f.UniqueId,
//         Name: f.Name,
//         FileRef: f.ServerRelativeUrl,
//         Created: f.TimeCreated,
//         CreatedBy: f.Author?.Title || '',
//         Modified: f.TimeLastModified,
//         ModifiedBy: f.ModifiedBy?.Title || ''
//       }));

//       this.setState({ items: mapped });
//     } catch (error) {
//       console.error("Error loading documents:", error);
//     }
//   }

//   private handleFilterChange = (field: keyof IState['filters'], value: string) => {
//     this.setState(prevState => ({
//       filters: {
//         ...prevState.filters,
//         [field]: value
//       }
//     }));
//   };

//   private handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     try {
//       const folder = sp.web.getFolderByServerRelativeUrl(this.libraryName);
//       await folder.files.add(file.name, file, true);
//       alert("File uploaded successfully!");
//       await this.loadDocuments(); // refresh list after upload
//     } catch (error) {
//       console.error("Upload failed", error);
//       alert("Upload failed, check console.");
//     }
//   };

//   public render(): React.ReactElement<IMainsalarysProps> {
//     const { filters, items } = this.state;

//     const filteredItems = items.filter(item =>
//       item.ID.toString().includes(filters.ID) &&
//       item.Name.toLowerCase().includes(filters.Name.toLowerCase()) &&
//       item.Modified.toLowerCase().includes(filters.Modified.toLowerCase()) &&
//       item.ModifiedBy.toLowerCase().includes(filters.ModifiedBy.toLowerCase()) &&
//       item.Created.toLowerCase().includes(filters.Created.toLowerCase()) &&
//       item.CreatedBy.toLowerCase().includes(filters.CreatedBy.toLowerCase())
//     );

//     return (
//       <section className={styles.mainsalarys}>
//         {/* Upload Button */}
//         <div className={styles.actions}>
//           <button onClick={() => document.getElementById("fileUpload")?.click()}>
//             + New Document
//           </button>
//           <input
//             id="fileUpload"
//             type="file"
//             style={{ display: "none" }}
//             onChange={this.handleUpload}
//           />
//         </div>

//         {/* Documents Table */}
//         <table className={styles.table}>
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Modified</th>
//               <th>Modified By</th>
//               <th>Created</th>
//               <th>Created By</th>
//             </tr>
//             <tr className={styles.filterRow}>
//               <th><input type="text" placeholder="Search ID" value={filters.ID} onChange={e => this.handleFilterChange('ID', e.target.value)} /></th>
//               <th><input type="text" placeholder="Search Name" value={filters.Name} onChange={e => this.handleFilterChange('Name', e.target.value)} /></th>
//               <th><input type="text" placeholder="Search Modified" value={filters.Modified} onChange={e => this.handleFilterChange('Modified', e.target.value)} /></th>
//               <th><input type="text" placeholder="Search Modified By" value={filters.ModifiedBy} onChange={e => this.handleFilterChange('ModifiedBy', e.target.value)} /></th>
//               <th><input type="text" placeholder="Search Created" value={filters.Created} onChange={e => this.handleFilterChange('Created', e.target.value)} /></th>
//               <th><input type="text" placeholder="Search Created By" value={filters.CreatedBy} onChange={e => this.handleFilterChange('CreatedBy', e.target.value)} /></th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredItems.map((item, index) => (
//               <tr key={index}>
//                 <td>{item.ID}</td>
//                 <td>
//                   <a href={item.FileRef} target="_blank" rel="noopener noreferrer">
//                     {item.Name}
//                   </a>
//                 </td>
//                 <td>{new Date(item.Modified).toLocaleString()}</td>
//                 <td>{item.ModifiedBy}</td>
//                 <td>{new Date(item.Created).toLocaleString()}</td>
//                 <td>{item.CreatedBy}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </section>
//     );
//   }
// }
