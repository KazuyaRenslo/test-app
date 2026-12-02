import './App.css'

function App() {

  const yourName = "Kazuya Renslo";

  const currentYear = 2026;

  const favcolor = "blue";


  return (
    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <ul>
        <li style={{ color: favcolor }}>Webpages</li>

        <li style={{ color: favcolor }}>Applications</li>

        <li style={{ color: favcolor }}>Informational websites</li>

      </ul>

      <img src="./src/assets/images (14).jpg" alt="Code" />

    </div>



  )

}


export default App;
