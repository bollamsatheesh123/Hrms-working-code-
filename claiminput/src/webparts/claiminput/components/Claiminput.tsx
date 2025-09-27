import * as React from 'react';
import { useState, useEffect } from 'react';
import { sp } from '@pnp/sp/presets/all';
import styles from './Claiminput.module.scss';
import { IClaiminputProps } from './IClaiminputProps';

interface IUser {
  Id: number;
  Title: string;
  Email: string;
}

export interface IClaimInputState {
  Title: string;
  EmployeeNameId: number | undefined;
  EmployeeID: string;
  Department: string;
  ClaimNumber: string;
  ClaimDate: string;
  ClaimAmount: number;
  ClaimStatus: string;
  MedicalReport?: File | undefined;
  Remarks: string;
  ApproverId: number | undefined;
}

const Claiminput: React.FC<IClaiminputProps> = ({ description, context }) => {
  const [formData, setFormData] = useState<IClaimInputState>({
    Title: '',
    EmployeeNameId: undefined,
    EmployeeID: '',
    Department: 'IT',
    ClaimNumber: '',
    ClaimDate: '',
    ClaimAmount: 0,
    ClaimStatus: 'Submitted',
    MedicalReport: undefined,
    Remarks: '',
    ApproverId: undefined,
  });

  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    sp.setup({ spfxContext: context });
  }, [context]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const currentUser = await sp.web.currentUser.get();
        setFormData(prev => ({
          ...prev,
          EmployeeNameId: currentUser.Id,
          EmployeeID: currentUser.LoginName || '', // optional, depending on your needs
        }));
        const allUsers: IUser[] = await sp.web.siteUsers.filter("PrincipalType eq 1").get();
        setUsers(allUsers);
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };
    fetchUsers();
  }, []);

  // Generic input handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    if (name === 'ClaimAmount') {
      const parsed = parseFloat(value);
      setFormData(prev => ({
        ...prev,
        ClaimAmount: isNaN(parsed) ? 0 : parseFloat(parsed.toFixed(2)),
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // User select handler using user Id
  const handleUserSelect = (e: React.ChangeEvent<HTMLSelectElement>, field: 'EmployeeNameId' | 'ApproverId') => {
    const selectedId = parseInt(e.target.value, 10);
    if (!isNaN(selectedId)) {
      setFormData(prev => ({
        ...prev,
        [field]: selectedId,
      }));
    } else {
      // Reset if no selection
      setFormData(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setFormData(prev => ({
        ...prev,
        MedicalReport: files[0],
      }));
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setSuccess('');

    if (!formData.Title || !formData.EmployeeNameId || !formData.EmployeeID || !formData.ClaimNumber || !formData.ClaimDate) {
      setSuccess('Please fill all required fields.');
      setLoading(false);
      return;
    }

    try {
      let fileUrl = '';

      if (formData.MedicalReport) {
        // Upload file to document library folder MedicalReports
        const webInfo = await sp.web.select('ServerRelativeUrl')();
        const folderUrl = `${webInfo.ServerRelativeUrl}/Shared Documents/MedicalReports`;

        const folder = sp.web.getFolderByServerRelativePath(folderUrl);
        const added = await folder.files.add(formData.MedicalReport.name, formData.MedicalReport, true);
        fileUrl = added.data.ServerRelativeUrl;
      }

      // Prepare payload - only include needed fields
      const payload: any = {
        Title: formData.Title,
        EmployeeNameId: formData.EmployeeNameId,
        EmployeeID: formData.EmployeeID,
        Department: formData.Department,
        ClaimNumber: formData.ClaimNumber,
        ClaimDate: formData.ClaimDate,
        ClaimAmount: formData.ClaimAmount,
        ClaimStatus: formData.ClaimStatus,
        Remarks: formData.Remarks,
      };

      if (fileUrl) {
        payload.MedicalReport = fileUrl; // Assuming MedicalReport is a text field holding URL
      }

      if (formData.ApproverId) {
        payload.ApproverId = formData.ApproverId;
      }

      await sp.web.lists.getByTitle('HealthClaim2').items.add(payload);

      setSuccess('Claim submitted successfully!');

      setFormData({
        Title: '',
        EmployeeNameId: formData.EmployeeNameId, // keep current user for convenience
        EmployeeID: formData.EmployeeID, // optionally reset or keep
        Department: 'IT',
        ClaimNumber: '',
        ClaimDate: '',
        ClaimAmount: 0,
        ClaimStatus: 'Submitted',
        MedicalReport: undefined,
        Remarks: '',
        ApproverId: undefined,
      });
    } catch (err) {
      console.error('Error submitting claim:', err);
      const error = err as { message?: string };
      setSuccess(`Error submitting claim: ${error.message || String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.claimInputSection}>
      <h2>{description}</h2>

      <label htmlFor="Title">Title *</label>
      <input
        id="Title"
        name="Title"
        placeholder="Title"
        value={formData.Title}
        onChange={handleChange}
      />

      <label htmlFor="EmployeeNameId">Employee Name *</label>
      <select
        id="EmployeeNameId"
        name="EmployeeNameId"
        value={formData.EmployeeNameId ?? ''}
        onChange={e => handleUserSelect(e, 'EmployeeNameId')}
      >
        <option value="">Select Employee</option>
        {users.map(user => (
          <option key={user.Id} value={user.Id}>
            {user.Title}
          </option>
        ))}
      </select>

      <label htmlFor="EmployeeID">Employee ID *</label>
      <input
        id="EmployeeID"
        name="EmployeeID"
        placeholder="Employee ID"
        value={formData.EmployeeID}
        onChange={handleChange}
      />

      <label htmlFor="Department">Department</label>
      <select id="Department" name="Department" value={formData.Department} onChange={handleChange}>
        <option value="IT">IT</option>
        <option value="SALES">SALES</option>
        <option value="HR">HR</option>
      </select>

      <label htmlFor="ClaimNumber">Claim Number *</label>
      <input
        id="ClaimNumber"
        name="ClaimNumber"
        placeholder="Claim Number"
        value={formData.ClaimNumber}
        onChange={handleChange}
      />

      <label htmlFor="ClaimDate">Claim Date *</label>
      <input
        type="date"
        id="ClaimDate"
        name="ClaimDate"
        value={formData.ClaimDate}
        onChange={handleChange}
      />

      <label htmlFor="ClaimAmount">Claim Amount</label>
      <input
        type="number"
        step="0.01"
        min="0"
        id="ClaimAmount"
        name="ClaimAmount"
        placeholder="Claim Amount"
        value={formData.ClaimAmount}
        onChange={handleChange}
      />

      <label htmlFor="ClaimStatus">Claim Status</label>
      <select
        id="ClaimStatus"
        name="ClaimStatus"
        value={formData.ClaimStatus}
        onChange={handleChange}
      >
        <option value="Submitted">Submitted</option>
        <option value="Approved">Approved</option>
        <option value="Rejected">Rejected</option>
        <option value="Pending">Pending</option>
      </select>

      <label htmlFor="MedicalReport">Medical Report</label>
      <input
        type="file"
        id="MedicalReport"
        name="MedicalReport"
        onChange={handleFileChange}
      />

      <label htmlFor="Remarks">Remarks</label>
      <textarea
        id="Remarks"
        name="Remarks"
        placeholder="Remarks"
        value={formData.Remarks}
        onChange={handleChange}
      />

      <label htmlFor="ApproverId">Approver</label>
      <select
        id="ApproverId"
        name="ApproverId"
        value={formData.ApproverId ?? ''}
        onChange={e => handleUserSelect(e, 'ApproverId')}
      >
        <option value="">Select Approver</option>
        {users.map(user => (
          <option key={user.Id} value={user.Id}>
            {user.Title}
          </option>
        ))}
      </select>

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Claim'}
      </button>

      {success && <div className={styles.successMessage}>{success}</div>}
    </section>
  );
};

export default Claiminput;
