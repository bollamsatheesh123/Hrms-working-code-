import * as React from 'react';
import styles from './Filess.module.scss';
import type { IFilessProps } from './IFilessProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

export interface IItem {
  ID: number;
  Title: string;
  Name: string;
  Age: number;
  Role: string;
}

export interface IFilessState {
  items: IItem[];
  form: {
    Title: string;
    Name: string;
    Age: string;
    Role: string;
  };
  editId: number | null;
}

export default class Filess extends React.Component<IFilessProps, IFilessState> {
  constructor(props: IFilessProps) {
    super(props);
    this.state = {
      items: [],
      form: {
        Title: '',
        Name: '',
        Age: '',
        Role: ''
      },
      editId: null
    };
  }

  public componentDidMount(): void {
    this.getItems();
  }

  // ✅ GET all items
  private getItems = (): void => {
    const url = `${this.props.siteUrl}/_api/web/lists/getbytitle('Files')/items`;
    this.props.spHttpClient.get(url, SPHttpClient.configurations.v1)
      .then((response: SPHttpClientResponse) => response.json())
      .then(data => this.setState({ items: data.value }));
  }

  // ✅ ADD or UPDATE item
  private saveItem = (): void => {
    const { Title, Name, Age, Role } = this.state.form;
    const { editId } = this.state;
    const body: any = {
      Title,
      Name,
      Age: parseInt(Age),
      Role
    };

    if (editId) {
      // 🔁 Edit item
      const updateUrl = `${this.props.siteUrl}/_api/web/lists/getbytitle('Files')/items(${editId})`;
      this.props.spHttpClient.post(updateUrl, SPHttpClient.configurations.v1, {
        headers: {
          'Accept': 'application/json;odata=nometadata',
          'Content-type': 'application/json;odata=nometadata',
          'IF-MATCH': '*',
          'X-HTTP-Method': 'MERGE'
        },
        body: JSON.stringify(body)
      }).then(() => {
        this.setState({ form: { Title: '', Name: '', Age: '', Role: '' }, editId: null });
        this.getItems();
      });
    } else {
      // ➕ Add new item
      const postUrl = `${this.props.siteUrl}/_api/web/lists/getbytitle('Files')/items`;
      this.props.spHttpClient.post(postUrl, SPHttpClient.configurations.v1, {
        headers: {
          'Accept': 'application/json;odata=nometadata',
          'Content-type': 'application/json;odata=nometadata'
        },
        body: JSON.stringify(body)
      }).then(() => {
        this.setState({ form: { Title: '', Name: '', Age: '', Role: '' } });
        this.getItems();
      });
    }
  }

  // ✏️ Set item for editing
  private editItem = (item: IItem): void => {
    this.setState({
      form: {
        Title: item.Title,
        Name: item.Name,
        Age: item.Age.toString(),
        Role: item.Role
      },
      editId: item.ID
    });
  }

  // ❌ Delete item
  private deleteItem = (id: number): void => {
    const url = `${this.props.siteUrl}/_api/web/lists/getbytitle('Files')/items(${id})`;
    this.props.spHttpClient.post(url, SPHttpClient.configurations.v1, {
      headers: {
        'IF-MATCH': '*',
        'X-HTTP-Method': 'DELETE'
      }
    }).then(() => this.getItems());
  }

  // 🔄 Handle input change
  private handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    this.setState(prev => ({
      form: { ...prev.form, [name]: value }
    }));
  }

  public render(): React.ReactElement<IFilessProps> {
    const { items, form, editId } = this.state;

    return (
      <section className={styles.filess}>
        <h2>Update Employees list📝	📝	 </h2>

        <div className={styles.form}>
          <input name="Title" placeholder="Title" value={form.Title} onChange={this.handleChange} />
          <input name="Name" placeholder="Name" value={form.Name} onChange={this.handleChange} />
          <input name="Age" type="number" placeholder="Age" value={form.Age} onChange={this.handleChange} />
          <select name="Role" value={form.Role} onChange={this.handleChange}>
            <option value="">Select Role</option>
            <option value="Developer">Developer</option>
            <option value="Tester">Tester</option>
            <option value="Cloud">Cloud</option>
          </select>
          <button onClick={this.saveItem}>{editId ? "Update" : "Submit"}</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th><th>Title</th><th>Name</th><th>Age</th><th>Role</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.ID}>
                <td>{item.ID}</td>
                <td>{item.Title}</td>
                <td>{item.Name}</td>
                <td>{item.Age}</td>
                <td>{item.Role}</td>
                <td>
                  <button onClick={() => this.editItem(item)}>Edit</button>
                  <button onClick={() => this.deleteItem(item.ID)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }
}
