

function App() {


  return ( 
     <div>
    <div>
      <Greeting/>
      <Farewell/>
      <h1> Texas website </h1>
      <p> This is Texas college</p>
      </div>
      <div> Chabil, Kathmandu</div>
    </div>
  );
}

export default App;
const Greeting =() =>{
  return<h1> Good Morning!</h1>;
};
const Farewell =() =>{
  return <h1> Goodbye!</h1>;
};