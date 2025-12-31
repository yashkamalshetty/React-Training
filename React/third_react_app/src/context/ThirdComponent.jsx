import { useContext } from "react";
import { UserContext } from "./UserContext";

function ThirdComponent() {

const userName = useContext(UserContext);

  return (
    <div>
      <h3>Third Component</h3>
      <h2>Welcome : {userName}</h2>
    </div>
  );
}
export default ThirdComponent;
