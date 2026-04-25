import logo from './logo.svg';
import './App.css';
import ParserDiv from './components/Parser';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
      </header>
      <ParserDiv></ParserDiv>
    </div>
  );
}

export default App;
