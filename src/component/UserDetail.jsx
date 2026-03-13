import "./UserDetail.css";

function UserDetail({ user }) {
  return (
    <div className="user-details">
      <p>
        <strong>Name:</strong> {user[0]}
      </p>
      <p>
        <strong>Designation:</strong> {user[1]}
      </p>
      <p>
        <strong>City:</strong> {user[2]}
      </p>
      <p>
        <strong>ID:</strong> {user[3]}
      </p>
      <p>
        <strong>Date:</strong> {user[4]}
      </p>
      <p>
        <strong>Salary:</strong> {user[5]}
      </p>
    </div>
  );
}

export default UserDetail;
