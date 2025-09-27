import * as React from 'react';
import { IUsergetProps } from './IUsergetProps';

const Userget: React.FC<IUsergetProps> = (props) => {
  return (
    <div style={{ padding: '10px', fontFamily: 'Segoe UI' }}>
      <h2>Welcome, {props.userName}</h2>
      <p><strong>Sick Leaves:</strong> {props.sickLeaves}</p>
    </div>
  );
};

export default Userget;
