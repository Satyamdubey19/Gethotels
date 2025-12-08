
const getStatusBadge = (isDeleted) => {
  return isDeleted ? (
    <span className="status-badge status-deleted">Deleted</span>
  ) : (
    <span className="status-badge status-confirmed">Confirmed</span>
  );
};

const QueryRow = ({ query, onEdit, onView, onDelete }) => {
  const isDeleted = query.status === "Deleted";

  return (
    <tr>
      <td>{query.fullName || "N/A"}</td>
      <td>{query.email || "N/A"}</td>
      <td>{query.travelers || "N/A"}</td>
      <td>{query.PlaceName || "N/A"}</td>
      <td>{getStatusBadge(isDeleted)}</td>
      <td className="action-links">
        {isDeleted ? (
          <span>-</span>
        ) : (
          <>
            <a
              href="#"
              className="action-view"
              onClick={(e) => {
                e.preventDefault();
                onView();
              }}
            >
              View
            </a>
            <a
              href="#"
              className="action-edit"
              onClick={(e) => {
                e.preventDefault();
                onEdit();
              }}
            >
              Edit
            </a>
            <a
              href="#"
              className="action-delete"
              onClick={(e) => {
                e.preventDefault();
                onDelete();
              }}
            >
              Delete
            </a>
          </>
        )}
      </td>
    </tr>
  );
};

const QueryTable = ({
  data,
  headers,
  type,
  handleOpenModal,
  handleOpenAlert,
}) => {

  return (
    <div className="content-table-container">
      <div className="table-wrapper">
        <table className="content-table">
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody id="query-table-details-container">
            {data && data.length > 0 ? (
              data.map((query, index) => (
                <QueryRow
                  key={index} 
                  query={query}
                  onView={() => handleOpenModal(query, index, type, false)}
                  onEdit={() => handleOpenModal(query, index, type, true)}
                  onDelete={() => handleOpenAlert(index, type)}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={headers.length}
                  style={{ textAlign: "center", padding: "2rem" }}
                >
                  No queries found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-data" id="query-totalData">
        <p className="data-info">Showing {data ? data.length : 0} results</p>
      </div>

    </div>
  );
};

export default QueryTable;
