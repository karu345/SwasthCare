function Reports() {
  return (
    <div className="reports-content p-4">
      {/* Header */}
      <div className="reports-header">
        <div>
          <h2>Medical Reports 📄</h2>

          <p>Upload and manage your medical reports easily.</p>
        </div>
      </div>

      {/* Upload Section */}
      <div className="upload-card">
        <h4>Upload New Report</h4>

        <div className="row g-4">
          {/* Report Name */}
          <div className="col-md-6">
            <label className="form-label">Report Name</label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter report name"
            />
          </div>

          {/* Report File */}
          <div className="col-md-6">
            <label className="form-label">Upload File</label>

            <input type="file" className="form-control" />
          </div>
        </div>

        <button className="submit-btn mt-4">Submit Report</button>
      </div>

      {/* Uploaded Reports */}
      <div className="reports-card">
        <h4>Uploaded Reports</h4>

        <table className="table">
          <thead>
            <tr>
              <th>Report Name</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Blood Test Report</td>

              <td>20 Feb 2025</td>

              <td>
                <span className="badge bg-success">Uploaded</span>
              </td>

              <td>
                <button className="action-btn view-btn">View</button>

                <button className="action-btn download-btn">Download</button>

                <button className="action-btn delete-btn">Delete</button>
              </td>
            </tr>

            <tr>
              <td>X-Ray Scan</td>

              <td>22 Feb 2025</td>

              <td>
                <span className="badge bg-success">Uploaded</span>
              </td>

              <td>
                <button className="action-btn view-btn">View</button>

                <button className="action-btn download-btn">Download</button>

                <button className="action-btn delete-btn">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Reports;
