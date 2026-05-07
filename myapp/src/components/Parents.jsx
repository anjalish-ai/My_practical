import React from "react";
import UserContext from "./UserContext";
import Child from "./Child";

function Parent() {
  const username = "Anjali";

  return (
    <UserContext.Provider value={username}>
      <h1>Parent Component</h1>
      <Child />
    </UserContext.Provider>
  );
}

export default Parent;