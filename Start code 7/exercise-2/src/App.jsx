import React from "react";

export const vinhData = {
  firstName: "Vinh",
  lastName: "Hoang Nhu",
  title: "PN Training Manager",
};

export const myData = {
  firstName: "My",
  lastName: "Ngo",
  title: "PN Trainer",
};

// User now receives props
export function User(props) {
  return (
    <div id="user" data-testid="user">
      <h2>
        {props.user.firstName} {props.user.lastName}
      </h2>
      <p>{props.user.title}</p>
    </div>
  );
}

function App() {
  return (
    <div id="app">
      <h1>PNV React Team !!</h1>
      <p>Here are some PNV React masters, do you know them?</p>

      {/* Pass different data to each User */}
      <User user={vinhData} />
      <User user={myData} />
    </div>
  );
}

export default App;
