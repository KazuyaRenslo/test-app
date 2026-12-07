import Header from './Components/Header/Header.jsx';
import Footer from './Components/Footer/Footer.jsx';
import Food from './Components/Food/Food.jsx';
import Card from './Components/Card/Card.jsx'; 
import AboutMeCard from './Components/Card/AboutMeCard.jsx'; 
import InterestCard from './Components/Card/InterestCard.jsx'; 

function App() {
  return (
    <div>
      <Header />
      <main>
        <h2>Welcome to my website!</h2>
        <Food />
        <AboutMeCard />
        <InterestCard />
      </main>
      <Footer />
    </div>
  );
}
export default App;