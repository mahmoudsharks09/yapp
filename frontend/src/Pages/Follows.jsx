import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { TbArrowLeft, TbUsers } from "react-icons/tb";
import api, { getErrorMessage } from "../api/api";
import Avatar from "../Components/Avatar";
import Empty from "../Components/Empty";
import Loading from "../Components/Loading";

// type: "followers" or "following"
const Follows = ({ type }) => {
  const { id } = useParams();
  const [users, setUsers] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setUsers(null);
    setError("");
    api
      .get(`/users/${id}/${type}`)
      .then((res) => active && setUsers(res.data.data.users))
      .catch((err) => active && setError(getErrorMessage(err)));
    return () => {
      active = false;
    };
  }, [id, type]);

  if (error) return <p className="text-danger text-center">{error}</p>;
  if (!users) return <Loading />;

  return (
    <>
      <div className="d-flex align-items-center gap-2 mb-3">
        <Link to={`/profile/${id}`} className="btn btn-icon" aria-label="Back to the profile">
          <TbArrowLeft />
        </Link>
        <h1 className="page-title mb-0">{type === "followers" ? "Followers" : "Following"}</h1>
      </div>
      {users.length === 0 && (
        <Empty
          icon={TbUsers}
          text={type === "followers" ? "No followers yet." : "Not following anyone yet."}
        />
      )}
      {users.length > 0 && (
        <div className="card p-2">
          {users.map((user) => (
            <Link key={user._id} to={`/profile/${user._id}`} className="list-row">
              <Avatar user={user} />
              <div>
                <div className="fw-semibold">{user.name}</div>
                <div className="small text-secondary">@{user.username}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default Follows;
