function Summary({ details }) {
  return (
    <div>
      <p><strong>You are <span style={{color: "darkgreen"}}> {details.fullName}</span>.
      You were born <span style={{color: "darkgreen"}}> {details.birthdate}</span>,
      Which makes you <span style={{color: "darkgreen"}}> {details.age}</span> <br />

      years old now <span style={{color: "darkgreen"}}></span>. Long live and prosper human being. </strong>
      
      </p>
      
    </div>
  );
}

export default Summary;