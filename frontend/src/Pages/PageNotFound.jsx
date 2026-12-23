import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="empty">
      <h1 className="page-title">Page not found</h1>
      <p>The link may be old or written wrong.</p>
      <Link to="/" className="btn btn-primary">
        Go to Home
      </Link>
    </div>
  );
};

export default PageNotFound;
