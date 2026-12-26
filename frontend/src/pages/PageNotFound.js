import React from "react";
import { Link } from "react-router-dom";

// opens with path="*" when the url doesn't match any route
const PageNotFound = () => {
  return (
    <div className="card p-4 text-center">
      <h2>404</h2>
      <p>This page does not exist.</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
};

export default PageNotFound;
