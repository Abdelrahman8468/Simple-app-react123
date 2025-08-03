const App = () => {
  return (
    <div>
      <h1>Hello React!</h1>
      <img src="react-icon.svg" alt="React Logo" className="rotating" />
      <Ninjas />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
