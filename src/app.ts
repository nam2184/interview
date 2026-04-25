const nearley = require("nearley");
const grammar = require("./grammar.js");

type ParserOptions = {
   filepath: string 
}

class Parser {
  #options
  #parser

  constructor(options?: ParserOptions) {
    this.#options = options
    this.#parser = new nearley.Parser(nearley.Grammar.fromCompiled(grammar)) 
  }

  parse(str: string) {
    return this.#parser.feed(str)
  }
}

function parse() {
    var parser = new Parser()
    const output = parser.parse("1 + 1")
    console.log(JSON.stringify(output.results)[1] )
}

parse()