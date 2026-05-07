import React, { useContext } from "react";
import UserContext from "./UserContext";

function Child() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Child Component</h2>
      <h3>Hello {user}</h3>
    </div>
  );
}

export default Child;