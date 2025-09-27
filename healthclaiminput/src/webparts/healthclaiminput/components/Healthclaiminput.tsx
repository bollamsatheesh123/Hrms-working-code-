import * as React from 'react';
import { useEffect, useState } from 'react';
import { DatePicker } from '@fluentui/react';
import { sp } from '@pnp/sp/presets/all';
import { IHealthclaiminputProps } from './IHealthclaiminputProps';
import styles from './Healthclaiminput.module.scss';

const Healthclaiminput: React.FC<IHealthclaiminputProps> = ({ context }) => {
  const [employeeName, setEmployeeName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [department, setDepartment] = useState('IT');
  const [title, setTitle] = useState('');
  const [claimNumber, setClaimNumber] = useState('');
  const [claimDate, setClaimDate] = useState<Date | undefined>(new Date());
  const [claimAmount, setClaimAmount] = useState('');
  const [claimStatus, setClaimStatus] = useState('Submitted');
  const [medicalReport, setMedicalReport] = useState<File | null>(null);
  const [remarks, setRemarks] = useState('');
  const [approver, setApprover] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  // ✅ Setup PnP & fetch current user
  useEffect(() => {
    sp.setup({ spfxContext: context });
    sp.web.currentUser.get()
      .then(user => {
        setEmployeeName(user.Title);
        setEmployeeId(user.Email);
      })
      .catch(console.error);
  }, [context]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) setMedicalReport(e.target.files[0]);
  };

  const handleSubmit = async () => {
    try {
      const item = await sp.web.lists.getByTitle("Health Claim").items.add({
        Title: title,
        EmployeeName: employeeName,
        EmployeeID: employeeId,
        Department: department,
        ClaimNumber: claimNumber,
        ClaimDate: claimDate,
        ClaimAmount: claimAmount,
        ClaimStatus: claimStatus,
        Remarks: remarks,
        Approver: approver
      });

      if (medicalReport) {
        await sp.web.lists.getByTitle("Health Claim")
          .items.getById(item.data.Id)
          .attachmentFiles.add(medicalReport.name, medicalReport);
      }

      alert("Claim submitted successfully!");
      setIsOpen(false);
      setTitle(""); setClaimNumber(""); setClaimAmount(""); setRemarks(""); setMedicalReport(null);

    } catch (err) {
      console.error("Error saving claim", err);
      alert("Error saving claim. Check console.");
    }
  };

  return (
    <div className={styles.container}>
      {!isOpen && (
        <button className={styles.addNewButton} onClick={() => setIsOpen(true)}>
          ➕ Add New Claim
        </button>
      )}

      {isOpen && (
        <div className={styles.formContainer}>
          <h2>Add Health Claim</h2>
          <div><label>Title</label><input value={title} onChange={e => setTitle(e.target.value)} /></div>
          <div><label>Employee Name</label><input value={employeeName} disabled /></div>
          <div><label>Employee ID</label><input value={employeeId} disabled /></div>
          <div>
            <label>Department</label>
            <select value={department} onChange={e => setDepartment(e.target.value)}>
              <option value="IT">IT</option>
              <option value="SALES">SALES</option>
              <option value="HR">HR</option>
            </select>
          </div>
          <div><label>Claim Number</label><input value={claimNumber} onChange={e => setClaimNumber(e.target.value)} /></div>
          <div><label>Claim Date</label><DatePicker value={claimDate} onSelectDate={date => setClaimDate(date ?? undefined)} /></div>
          <div><label>Claim Amount</label><input type="number" value={claimAmount} onChange={e => setClaimAmount(e.target.value)} /></div>
          <div>
            <label>Claim Status</label>
            <select value={claimStatus} onChange={e => setClaimStatus(e.target.value)}>
              <option value="Submitted">Submitted</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <div><label>Medical Report (Upload)</label><input type="file" onChange={handleFileChange} /></div>
          <div><label>Remarks</label><textarea value={remarks} onChange={e => setRemarks(e.target.value)} /></div>
          <div><label>Approver</label><input value={approver} onChange={e => setApprover(e.target.value)} placeholder="Approver Email or Name" /></div>

          <button className={styles.submitButton} onClick={handleSubmit}>Submit</button>
          <button className={styles.cancelButton} onClick={() => setIsOpen(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default Healthclaiminput;
