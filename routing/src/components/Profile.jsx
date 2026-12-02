import { Outlet, Link} from "react-router";

const Profile = () => {
  return (
    <div>
      <h1>Hello from profile page!</h1>
      <p>So, how are you?</p>
      <hr />
      <h2>The profile visited is here:</h2>
    <Link to="Spinach">Spinach</Link>

      <Outlet />
    </div>
  );
};

export default Profile;
