import { useState } from "react";
import WhoAmI from "./WhoAmI";
import Summary from "./Summary";

function App() {
  const [details, setDetails] = useState({
    fullName: "",
    birthdate: "",
    age: ""
  });

  const resetDetails = () => {
    setDetails({
      fullName: "",
      birthdate: "",
      age: ""
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Personal Details</h2>
      <WhoAmI
        details={details}
        setDetails={setDetails}
        resetDetails={resetDetails}
      />

      <h2>Summary</h2>
      <Summary details={details} />
    </div>
  );
}

export default App;