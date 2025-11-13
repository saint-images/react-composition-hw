import './App.css'
import Card from "./components/Card";

function App() {
  return (
    <div className="app">
      <Card
        title="Imageless"
        description="No cool image here"
        link="/"
        linkText="Go Somewhere"
      />
      <Card
        title="Image"
        description="Now here we have a cool Image!!!"
        link="/"
        linkText="Go Somewhere"
        image="https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60012290/images/m1.png"
      />
    </div>
  )
}

export default App;
