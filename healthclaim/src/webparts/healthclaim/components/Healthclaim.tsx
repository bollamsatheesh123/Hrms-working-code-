// import * as React from 'react';
// import styles from './Healthclaim.module.scss';
// import type { IHealthclaimProps } from './IHealthclaimProps';


// export default class Healthclaim extends React.Component<IHealthclaimProps> {
//   public render(): React.ReactElement<IHealthclaimProps> {
//     const {
//     } = this.props;

//     return (
//       <section >
        
//       </section>
//     );
//   }
// }


// correct code department pending




// correct code with load data in sharepoint site


import * as React from "react";
import { useEffect, useState } from "react";
import { sp } from "@pnp/sp/presets/all";
import styles from "./Healthclaim.module.scss";
import { IHealthclaimProps } from "./IHealthclaimProps";

interface IClaimItem {
  Id: number;
  Title: string;
  EmployeeName: { Title: string };
  EmployeeID: string;
  Department: string;
  ClaimAmount: number;
  ClaimDate: string;
  ClaimStatus: string;
  MedicalReport?: string;
  Remarks?: string;
  Approver?: string;
}

const Healthclaim: React.FC<IHealthclaimProps> = ({ description, siteUrl }) => {
  const [claims, setClaims] = useState<IClaimItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    if (!siteUrl) {
      setError("Site URL not provided.");
      setLoading(false);
      return;
    }

    // Configure PnPjs to use the siteUrl passed in props
    sp.setup({
      sp: {
        baseUrl: siteUrl,
      },
    });

    const fetchClaims = async () => {
      try {
        // Get current user from the configured siteUrl context
        const currentUser = await sp.web.currentUser.get();
        console.log("Logged-in User:", currentUser);

        // Fetch claims filtered by current user ID
        const items: any[] = await sp.web.lists
          .getByTitle("Healthclaim")
          .items.select(
            "Id",
            "Title",
            "EmployeeName/Title",
            "EmployeeID",
            "Department",
            "ClaimAmount",
            "ClaimDate",
            "ClaimStatus",
            "MedicalReport",
            "Remarks",
            "Approver/Title"
          )
          .expand("EmployeeName", "Approver")
          .filter(`EmployeeNameId eq ${currentUser.Id}`)
          .orderBy("Created", false)
          .get();

        const claimItems: IClaimItem[] = items.map((item) => ({
          Id: item.Id,
          Title: item.Title,
          EmployeeName: { Title: item.EmployeeName?.Title || "Unknown" },
          EmployeeID: item.EmployeeID || "N/A",
          Department: item.Department || "N/A",
          ClaimAmount: item.ClaimAmount || 0,
          ClaimDate: item.ClaimDate
            ? new Date(item.ClaimDate).toLocaleDateString()
            : "N/A",
          ClaimStatus: item.ClaimStatus || "Pending",
          MedicalReport: item.MedicalReport || "",
          Remarks: item.Remarks || "",
          Approver: item.Approver?.Title || "N/A",
        }));

        setClaims(claimItems);
        setError(null);
      } catch (err) {
        console.error("Error fetching claims:", err);
        setError("Failed to load claims. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchClaims();
  }, [siteUrl]);

  const filteredClaims = claims.filter(
    (claim) =>
      claim.Title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.EmployeeName.Title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.EmployeeID.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.Department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.ClaimStatus.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className={styles.healthClaimSection}>
      <h2 className={styles.heading}>🏥 {description}</h2>

      <input
        type="text"
        placeholder="🔍 Search by Claim Title, ID, Department, Status..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className={styles.searchBar}
      />

      {loading && <div className={styles.loader}>⏳ Loading your claims...</div>}
      {error && <div className={styles.error}>{error}</div>}

      {!loading && !error && filteredClaims.length === 0 && (
        <div className={styles.noData}>⚠️ No claims found for your account.</div>
      )}

      {!loading && !error && filteredClaims.length > 0 && (
        <div className={styles.tableWrapper}>
          <table className={styles.claimTable}>
            <thead>
              <tr>
                <th>Claim Title</th>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Claim Amount</th>
                <th>Claim Date</th>
                <th>Status</th>
                <th>Medical Report</th>
                <th>Remarks</th>
                <th>Approver</th>
              </tr>
            </thead>
            <tbody>
              {filteredClaims.map((claim) => (
                <tr key={claim.Id} className={styles.fadeIn}>
                  <td>{claim.Title}</td>
                  <td>{claim.EmployeeName.Title}</td>
                  <td>{claim.EmployeeID}</td>
                  <td>{claim.Department}</td>
                  <td>₹{claim.ClaimAmount}</td>
                  <td>{claim.ClaimDate}</td>
                  <td>
                    <span
                      className={`${styles.status} ${
                        claim.ClaimStatus === "Submitted"
                          ? styles.submitted
                          : claim.ClaimStatus === "Approved"
                          ? styles.approved
                          : claim.ClaimStatus === "Rejected"
                          ? styles.rejected
                          : styles.pending
                      }`}
                    >
                      {claim.ClaimStatus}
                    </span>
                  </td>
                  <td>
                    {claim.MedicalReport ? (
                      <a
                        href={claim.MedicalReport}
                        target="_blank"
                        rel="noreferrer"
                      >
                        📎 View Report
                      </a>
                    ) : (
                      "N/A"
                    )}
                  </td>
                  <td>{claim.Remarks}</td>
                  <td>{claim.Approver}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

 export default Healthclaim;


