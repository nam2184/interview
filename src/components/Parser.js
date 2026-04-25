import { useState } from "react";
import nearley from 'nearley'

export default function ParserDiv() {
 const [string, setString] = useState('')
 const [result, setResult] = useState('')

  const parse = () => {
      const parser = new nearley.Parser(nearley.Grammar.fromCompiled(window.grammar)) 
      const output = parser.feed(string)
      setResult(output.results)
  }
 
  const handleChange = (e) => {
    setString(e.target.value); // Updates state with the new character(s)
  };
 
  return (
    <div>
    <input type="text" onKeyDown={(e) => parse()} onChange={(e)=> handleChange(e)}></input>
      <div>
      {string &&
        <div> 
          Results : {result}
        </div> 
      }
    </div>
    </div>
  );
}
