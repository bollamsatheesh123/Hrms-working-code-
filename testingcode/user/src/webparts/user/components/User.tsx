import * as React from 'react';
import { SPHttpClient } from '@microsoft/sp-http';

export interface IUserProps {
  spHttpClient: SPHttpClient;
  siteUrl: string;
}

const User: React.FC<IUserProps> = ({ spHttpClient, siteUrl }) => {
  const [formData, setFormData] = React.useState({
    Title: '',
    EmployeeName: '',
    EmailId: '',
    StartDate: '',
    EndDate: '',
    TotalDays: 0
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'TotalDays' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const postData = {
      Title: formData.Title,
      EmployeeName: { 'Claims': `i:0#.f|membership|${formData.EmployeeName}` }, // Person field format
      EmailId: formData.EmailId,
      StartDate: formData.StartDate,
      EndDate: formData.EndDate,
      TotalDays: formData.TotalDays
    };

    try {
      const response = await spHttpClient.post(
        `${siteUrl}/_api/web/lists/getbytitle('test')/items`,
        SPHttpClient.configurations.v1,
        {
          headers: {
            'Accept': 'application/json;odata=verbose',
            'Content-type': 'application/json;odata=verbose',
            'odata-version': ''
          },
          body: JSON.stringify(postData)
        }
      );

      if (response.ok) {
        alert('Item submitted successfully!');
      } else {
        const error = await response.json();
        console.error('SP Error:', error);
        alert(`Error: ${error?.error?.message?.value}`);
      }
    } catch (err) {
      console.error('Unexpected error:', err);
      alert('An unexpected error occurred.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20, maxWidth: 600 }}>
      <label>Title: <input name="Title" value={formData.Title} onChange={handleChange} required /></label><br />
      <label>Employee Name (email): <input name="EmployeeName" value={formData.EmployeeName} onChange={handleChange} required /></label><br />
      <label>Email ID: <input name="EmailId" value={formData.EmailId} onChange={handleChange} required /></label><br />
      <label>Start Date: <input name="StartDate" type="date" value={formData.StartDate} onChange={handleChange} required /></label><br />
      <label>End Date: <input name="EndDate" type="date" value={formData.EndDate} onChange={handleChange} required /></label><br />
      <label>Total Days: <input name="TotalDays" type="number" value={formData.TotalDays} onChange={handleChange} required /></label><br /><br />
      <button type="submit">Submit</button>
    </form>
  );
};

export default User;
