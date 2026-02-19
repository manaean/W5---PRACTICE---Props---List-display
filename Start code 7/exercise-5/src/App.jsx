import { ITEMS } from "./data";

function Card({ item }) {
  return (
    <div className="card">
      <img src={item.image} alt={item.name} />
      <h3>{item.name}</h3>
      <p>{item.department}</p>
      <p><i>{item.position}</i></p>
      <p className="expiration">
        Expiration: {item.expirationDate}
    </div>
  );
}

function App() {
  return (
    <div className="app">
      {ITEMS.map((item) => (
        <Card key={item.id} item={item} />
      ))}
    </div>
  );
}

export default App;
