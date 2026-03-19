function Exibetextopersonalisado(props) {
  return <h1>Olá, {props.name}</h1>
}
const Home =() => 
  <Exibetextopersonalisado name="karina"/>;

export default Home;