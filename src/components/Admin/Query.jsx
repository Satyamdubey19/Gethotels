import React from "react";
import { useAdminData } from ".././Context/AdminDataContext";
import QueryTable from "./QueryTable";
import { useOutletContext } from "react-router-dom"; // Import this

const Query = () => {
  const { packageQuery, contactQuery } = useAdminData();
  const allQueries = [...packageQuery, ...contactQuery];

  const { handleOpenModal, handleOpenAlert } = useOutletContext();

  const headers = [
    "FullName",
    "Email",
    "No. of Traveller",
    "PlaceName",
    "Status",
    "Actions",
  ];

  return (
    <section id="query-content" className="tab-content active">
      <h1 className="content-header">Query</h1>

      <QueryTable
        data={allQueries}
        headers={headers}
        type="packageQuery"
        handleOpenModal={handleOpenModal}
        handleOpenAlert={handleOpenAlert}
      />
    </section>
  );
};

export default Query;
