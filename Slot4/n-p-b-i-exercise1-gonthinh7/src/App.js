import logo from "./logo.svg";
import "./App.css";
import Hello from "./components/Hello";
import ListPerson from "./components/ListPerson";
import Footer from "./components/Footer";
import Pizza from "./components/Pizza";
import "bootstrap/dist/css/bootstrap.min.css";
import PizzaList from "./components/PizzaList";

function App() {
  return (
    <div>
      <Hello />
      <ListPerson />
      <PizzaList />
      <Footer
        id="DE190361"
        name="Nguyễn Xuân Thịnh"
        email="gonthinh7@gmail.com"
        github="https://github.com/gonthinh7/SU26_FER202_ThinhNX"
      />
    </div>
  );
}

export default App;
