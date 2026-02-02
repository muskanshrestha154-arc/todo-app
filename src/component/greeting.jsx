const Greeting = () => {
 return <h2>Greetings from React!</h2>;
};

export default Greeting;

// src/App.jsx
import Greeting from ‘./components/Greeting’;

const App = () => {
 return (
 <div>
 <h1>Hello World!</h1>
 <Greeting />
 </div>
 );
};

export default App;