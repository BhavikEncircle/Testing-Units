import React from "react";
import Todo from "./assets/Components/Todo";
import LoginForm from "./assets/Components/loginForm";

const App = () => {
  return (
    <div>
      <h2 className="flex flex-col items-center mt-5 font-bold text-2xl">
        Testing react app with Jest.
      </h2>
      <br />
      {/* <Todo /> */}
      <LoginForm />
    </div>
  );
};

export default App;
