function WhoAmI ({ details, setDetails, resetDetails }) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setDetails({ ...details, [name]: value });
  };

  return (
    <div>
      <div>
        <label>Full Name: </label>
        <input
          type="text"
          name="fullName"
          value={details.fullName}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Birthdate: </label>
        <input
          type="date"
          name="birthdate"
          value={details.birthdate}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Age: </label>
        <input
          type="number"
          name="age"
          value={details.age}
          onChange={handleChange}
        />
      </div>

      <button onClick={resetDetails}>Reset</button>
    </div>
  );
}

export default WhoAmI;