import React from "react";
import Hello from "@/components/hello";

const Home = () => {
  console.log("Home page rendering...");
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main landing page of the application.</p>
      <Hello />
    </div>
  );
};

export default Home;