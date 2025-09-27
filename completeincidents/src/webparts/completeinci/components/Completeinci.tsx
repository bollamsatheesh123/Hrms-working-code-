

// import * as React from "react";
// import { useEffect, useState } from "react";
// import { spfi, SPFx } from "@pnp/sp";
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/site-users/web";
// import "@pnp/sp/profiles";

// import { ICompleteinciProps } from "./ICompleteinciProps";
// import styles from "./Completeinci.module.scss"; // ✅ Use CSS Module

// interface IIncident {
//   Id: number;
//   Title: string;
//   IncidentID: string;
//   Description: string;
//   Department: string;
//   Priority: string;
//   Status: string;
//   DateReported: string;
//   ReportedBy?: string;
//   AssignedTo?: string;
// }

// const Completeinci: React.FC<ICompleteinciProps> = ({ context, description }) => {
//   const [incidents, setIncidents] = useState<IIncident[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);

//   const sp = spfi().using(SPFx(context));

//   useEffect(() => {
//     const fetchIncidents = async () => {
//       try {
//         const user = await sp.web.currentUser();
//         const email = user.Email;

//         const profile = await sp.profiles.myProperties();
//         const jobTitle =
//           profile?.UserProfileProperties?.find(
//             (p: any) => p.Key === "SPS-JobTitle"
//           )?.Value || "";

//         let items: any[] = [];

//         if (jobTitle.toLowerCase() === "manager") {
//           items = await sp.web.lists
//             .getByTitle("Incidents1")
//             .items.select(
//               "Id",
//               "Title",
//               "IncidentID",
//               "Description",
//               "Department",
//               "Priority",
//               "Status",
//               "DateReported",
//               "ReportedBy",
//               "AssignedTo"
//             )();
//         } else {
//           items = await sp.web.lists
//             .getByTitle("Incidents1")
//             .items.select(
//               "Id",
//               "Title",
//               "IncidentID",
//               "Description",
//               "Department",
//               "Priority",
//               "Status",
//               "DateReported",
//               "ReportedBy",
//               "AssignedTo"
//             )
//             .filter(`ReportedBy eq '${email}' or AssignedTo eq '${email}'`)();
//         }

//         setIncidents(items);
//       } catch (error) {
//         console.error("Error fetching incidents:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchIncidents();
//   }, []);

//   // ✅ Date formatting function
//   const formatDate = (dateString: string): string => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <div className={styles.completeinci}>
//       <h2 className={styles.heading}>Incidents Records</h2>
//       <p></p>

//       {loading && <p>Loading...</p>}
//       {!loading && incidents.length === 0 && <p>No records found.</p>}

//       {!loading && incidents.length > 0 && (
//         <div className={styles.tableWrapper}>
//           <table className={styles.table}>
//             <thead>
//               <tr>
//                 <th>Incident ID</th>
//                 <th>Title</th>
//                 <th>Description</th>
//                 <th>Department</th>
//                 <th>Priority</th>
//                 <th>Status</th>
//                 <th>Reported By</th>
//                 <th>Assigned To</th>
//                 <th>Date Reported</th>
//               </tr>
//             </thead>
//             <tbody>
//               {incidents.map((item) => (
//                 <tr key={item.Id}>
//                   <td>{item.IncidentID}</td>
//                   <td>{item.Title}</td>
//                   <td>{item.Description}</td>
//                   <td>{item.Department}</td>
//                   <td>{item.Priority}</td>
//                   <td>{item.Status}</td>
//                   <td>{item.ReportedBy}</td>
//                   <td>{item.AssignedTo}</td>
//                   <td>{formatDate(item.DateReported)}</td> {/* ✅ Fixed */}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Completeinci;





// import * as React from "react";
// import { useEffect, useState } from "react";
// import { spfi, SPFx } from "@pnp/sp";
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/site-users/web";
// import "@pnp/sp/profiles";

// import { ICompleteinciProps } from "./ICompleteinciProps";
// import styles from "./Completeinci.module.scss";

// interface IIncident {
//   Id: number;
//   Title: string;
//   IncidentID: string;
//   Description: string;
//   Department: string;
//   Priority: string;
//   Status: string;
//   DateReported: string;
//   ReportedBy?: string;
//   AssignedTo?: string;
// }

// const Completeinci: React.FC<ICompleteinciProps> = ({ context }) => {
//   const [incidents, setIncidents] = useState<IIncident[]>([]);
//   const [filteredIncidents, setFilteredIncidents] = useState<IIncident[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [isManager, setIsManager] = useState<boolean>(false);
//   const [searchText, setSearchText] = useState<string>("");

//   const sp = spfi().using(SPFx(context));

//   useEffect(() => {
//     const fetchIncidents = async () => {
//       try {
//         const user = await sp.web.currentUser();
//         const email = user.Email;

//         const profile = await sp.profiles.myProperties();
//         const jobTitle =
//           profile?.UserProfileProperties?.find(
//             (p: any) => p.Key === "SPS-JobTitle"
//           )?.Value || "";

//         let items: any[] = [];

//         if (jobTitle.toLowerCase() === "manager") {
//           setIsManager(true);
//           items = await sp.web.lists
//             .getByTitle("Incidents1")
//             .items.select(
//               "Id",
//               "Title",
//               "IncidentID",
//               "Description",
//               "Department",
//               "Priority",
//               "Status",
//               "DateReported",
//               "ReportedBy",
//               "AssignedTo"
//             )();
//         } else {
//           setIsManager(false);
//           items = await sp.web.lists
//             .getByTitle("Incidents1")
//             .items.select(
//               "Id",
//               "Title",
//               "IncidentID",
//               "Description",
//               "Department",
//               "Priority",
//               "Status",
//               "DateReported",
//               "ReportedBy",
//               "AssignedTo"
//             )
//             .filter(`ReportedBy eq '${email}' or AssignedTo eq '${email}'`)();
//         }

//         setIncidents(items);
//         setFilteredIncidents(items);
//       } catch (error) {
//         console.error("Error fetching incidents:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchIncidents();
//   }, []);

//   // ✅ Date formatting
//   const formatDate = (dateString: string): string => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // ✅ Search function
//   const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.toLowerCase();
//     setSearchText(value);

//     const filtered = incidents.filter(
//       (item) =>
//         item.Title?.toLowerCase().includes(value) ||
//         item.IncidentID?.toLowerCase().includes(value) ||
//         item.Department?.toLowerCase().includes(value) ||
//         item.Priority?.toLowerCase().includes(value) ||
//         item.Status?.toLowerCase().includes(value) ||
//         item.ReportedBy?.toLowerCase().includes(value) ||
//         item.AssignedTo?.toLowerCase().includes(value)
//     );

//     setFilteredIncidents(filtered);
//   };

//   return (
//     <div className={styles.completeinci}>
//       <h2 className={styles.heading}>Incidents Records</h2>

//       {loading && <p>Loading...</p>}
//       {!loading && incidents.length === 0 && <p>No records found.</p>}

//       {/* ✅ Show search bar only if Manager */}
//       {isManager && (
//         <div className={styles.searchWrapper}>
//           <input
//             type="text"
//             placeholder="Search by any field..."
//             value={searchText}
//             onChange={handleSearch}
//             className={styles.searchBox}
//           />
//         </div>
//       )}

//       {!loading && filteredIncidents.length > 0 && (
//         <div className={styles.tableWrapper}>
//           <table className={styles.table}>
//             <thead>
//               <tr>
//                 <th>Incident ID</th>
//                 <th>Title</th>
//                 <th>Description</th>
//                 <th>Department</th>
//                 <th>Priority</th>
//                 <th>Status</th>
//                 <th>Reported By</th>
//                 <th>Assigned To</th>
//                 <th>Date Reported</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredIncidents.map((item) => (
//                 <tr key={item.Id}>
//                   <td>{item.IncidentID}</td>
//                   <td>{item.Title}</td>
//                   <td>{item.Description}</td>
//                   <td>{item.Department}</td>
//                   <td>{item.Priority}</td>
//                   <td>{item.Status}</td>
//                   <td>{item.ReportedBy}</td>
//                   <td>{item.AssignedTo}</td>
//                   <td>{formatDate(item.DateReported)}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Completeinci;

import * as React from "react";
import { useEffect, useState } from "react";
import { spfi, SPFx } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/site-users/web";
import "@pnp/sp/profiles";

import { ICompleteinciProps } from "./ICompleteinciProps";
import styles from "./Completeinci.module.scss";

interface IIncident {
  Id: number;
  Title: string;
  IncidentID: string;
  Description: string;
  Department: string;
  Priority: string;
  Status: string;
  DateReported: string;
  ReportedBy?: string;
  AssignedTo?: string;
}

const Completeinci: React.FC<ICompleteinciProps> = ({ context }) => {
  const [incidents, setIncidents] = useState<IIncident[]>([]);
  const [filteredIncidents, setFilteredIncidents] = useState<IIncident[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isManager, setIsManager] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>("");

  const sp = spfi().using(SPFx(context));

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const user = await sp.web.currentUser();
        const email = user.Email;

        // ✅ Fetch user profile to get JobTitle
        const profile = await sp.profiles.myProperties();
        const jobTitle =
          profile?.UserProfileProperties?.find(
            (p: any) => p.Key === "SPS-JobTitle"
          )?.Value || "";

        let items: any[] = [];

        if (jobTitle.toLowerCase() === "manager") {
          // ✅ Manager: show ALL employees’ records BUT only "Resolved" status
          setIsManager(true);
          items = await sp.web.lists
            .getByTitle("Incidents1")
            .items.select(
              "Id",
              "Title",
              "IncidentID",
              "Description",
              "Department",
              "Priority",
              "Status",
              "DateReported",
              "ReportedBy",
              "AssignedTo"
            )
            .filter(`Status eq 'Resolved'`)();
        } else {
          // ✅ Non-manager: only their own records
          setIsManager(false);
          items = await sp.web.lists
            .getByTitle("Incidents1")
            .items.select(
              "Id",
              "Title",
              "IncidentID",
              "Description",
              "Department",
              "Priority",
              "Status",
              "DateReported",
              "ReportedBy",
              "AssignedTo"
            )
            .filter(`(ReportedBy eq '${email}' or AssignedTo eq '${email}')`)();
        }

        setIncidents(items);
        setFilteredIncidents(items);
      } catch (error) {
        console.error("Error fetching incidents:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, []);

  // ✅ Date formatting
  const formatDate = (dateString: string): string => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ✅ Search function
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();
    setSearchText(value);

    const filtered = incidents.filter(
      (item) =>
        item.Title?.toLowerCase().includes(value) ||
        item.IncidentID?.toLowerCase().includes(value) ||
        item.Department?.toLowerCase().includes(value) ||
        item.Priority?.toLowerCase().includes(value) ||
        item.Status?.toLowerCase().includes(value) ||
        item.ReportedBy?.toLowerCase().includes(value) ||
        item.AssignedTo?.toLowerCase().includes(value)
    );

    setFilteredIncidents(filtered);
  };

  return (
    <div className={styles.completeinci}>
      <h2 className={styles.heading}>Incidents Records</h2>

      {loading && <p>Loading...</p>}
      {!loading && incidents.length === 0 && <p>No records found.</p>}

      {/* ✅ Show search bar only if Manager */}
      {isManager && (
        <div className={styles.searchWrapper}>
          <input
            type="text"
            placeholder="Search by any field..."
            value={searchText}
            onChange={handleSearch}
            className={styles.searchBox}
          />
        </div>
      )}

      {!loading && filteredIncidents.length > 0 && (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Incident ID</th>
                <th>Title</th>
                <th>Description</th>
                <th>Department</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Reported By</th>
                <th>Assigned To</th>
                <th>Date Reported</th>
              </tr>
            </thead>
            <tbody>
              {filteredIncidents.map((item) => (
                <tr key={item.Id}>
                  <td>{item.IncidentID}</td>
                  <td>{item.Title}</td>
                  <td>{item.Description}</td>
                  <td>{item.Department}</td>
                  <td>{item.Priority}</td>
                  <td>{item.Status}</td>
                  <td>{item.ReportedBy}</td>
                  <td>{item.AssignedTo}</td>
                  <td>{formatDate(item.DateReported)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Completeinci;
