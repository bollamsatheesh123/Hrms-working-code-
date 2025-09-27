import * as React from 'react';
import styles from './Upload.module.scss';
import type { IUploadProps } from './IUploadProps';
import { sp } from '@pnp/sp/presets/all';
import { Label, MessageBar, MessageBarType } from '@fluentui/react';

interface UploadState {
  files: FileList | null;
  uploading: boolean;
  message: string;
  messageType: MessageBarType;
}

export default class Upload extends React.Component<IUploadProps, UploadState> {
  constructor(props: IUploadProps) {
    super(props);
    this.state = {
      files: null,
      uploading: false,
      message: '',
      messageType: MessageBarType.info,
    };
  }

  public componentDidMount(): void {
    sp.setup({ spfxContext: this.props.context });
  }

  private onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    this.setState({
      files,
      uploading: true,
      message: 'Uploading file(s)...',
      messageType: MessageBarType.info,
    });

    try {
      const siteUrl = this.props.context.pageContext.web.serverRelativeUrl;
      const libraryUrl = `${siteUrl}/Shared Documents`;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Upload file to document library folder
        await sp.web.getFolderByServerRelativePath(libraryUrl).files.add(file.name, file, true);

        // Add item to "mydata" list with Title and Folder columns
        await sp.web.lists.getByTitle('mydata').items.add({
          Title: file.name,  // Required column in most lists
           // Make sure this is a single line of text column in your list
        });
      }

      this.setState({
        uploading: false,
        message: 'File(s) uploaded successfully!',
        messageType: MessageBarType.success,
        files: null,
      });

      // Clear file input after upload
      event.target.value = '';
    } catch (error) {
      console.error(error);
      this.setState({
        uploading: false,
        message: 'Upload failed. See console for details.',
        messageType: MessageBarType.error,
      });
    }
  };

  public render(): React.ReactElement<IUploadProps> {
    const { uploading, message, messageType } = this.state;

    return (
      <section className={styles.upload}>
        <Label>Select file(s) to upload:</Label>
        <input
          type="file"
          multiple
          onChange={this.onFileChange}
          disabled={uploading}
        />
        {message && (
          <MessageBar messageBarType={messageType} isMultiline={false}>
            {message}
          </MessageBar>
        )}
      </section>
    );
  }
}
