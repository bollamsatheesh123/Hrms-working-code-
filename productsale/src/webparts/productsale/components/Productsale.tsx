


import * as React from 'react';
import { useState } from 'react';
import { TextField, Dropdown, PrimaryButton, DatePicker, IDropdownOption } from '@fluentui/react';
import { sp } from "@pnp/sp/presets/all";
import { IProductsaleProps } from './IProductsaleProps';
import styles from './Productsale.module.scss';

const locationOptions: IDropdownOption[] = [
  { key: 'Hyderabad', text: 'Hyderabad' },
  { key: 'Pune', text: 'Pune' },
  { key: 'Bangalore', text: 'Bangalore' },
];

const statusOptions: IDropdownOption[] = [
  { key: 'OPEN REQUEST', text: 'OPEN REQUEST' },
  { key: 'ONHOLD REQUEST', text: 'ONHOLD REQUEST' },
  { key: 'CLOSED REQUEST', text: 'CLOSED REQUEST' },
  { key: 'ONHOLD TASK', text: 'ONHOLD TASK' },
  { key: 'PENDING TASK', text: 'PENDING TASK' },
  { key: 'CLOSED TASK', text: 'CLOSED TASK' }
];

const Productsale: React.FC<IProductsaleProps> = ({ Siteurl, ListName, context }) => {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [status, setStatus] = useState('');

  const handleSubmit = async () => {
    try {
      await sp.web.lists.getByTitle(ListName).items.add({
        Title: title,
        Location: location,
        Budget: budget,
        Date: date?.toISOString(),
        Status: status
      });
      alert("Submitted successfully!");
    } catch (error) {
      console.error("Error submitting:", error);
      alert("Failed to submit");
    }
  };

  return (
    <section className={styles.formContainer}>
      <h1>Product Registration Form</h1>
      <TextField label="Title" value={title} onChange={(_, v) => setTitle(v || '')} required />
      <Dropdown
        label="Location"
        options={locationOptions}
        selectedKey={location}
        onChange={(_, option) => setLocation(option?.key as string)}
        required
      />
      <TextField label="Budget" value={budget} onChange={(_, v) => setBudget(v || '')} required />
      <DatePicker
        label="Date"
        value={date}
        onSelectDate={(d: Date | undefined) => setDate(d)}
        isRequired
      />
      <Dropdown
        label="Status"
        options={statusOptions}
        selectedKey={status}
        onChange={(_, option) => setStatus(option?.key as string)}
        required
      />
      <PrimaryButton className={styles.buttonStyle} text="Submit" onClick={handleSubmit} />
    </section>
  );
};

export default Productsale;
