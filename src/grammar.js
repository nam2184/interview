// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }

    const moo = require("moo");

    const lexer = moo.compile({
        ws: /[ \t]+/,
        number:  /0|[1-9][0-9]*/,
        times:  /\*/,
        add: /\+/,
        minus: /\-/,
        divide: /\//,
        comparators : /[<>]/
    });
var grammar = {
    Lexer: lexer,
    ParserRules: [
    {"name": "main", "symbols": ["MD"], "postprocess": ([first]) => first},
    {"name": "main", "symbols": ["AS"], "postprocess": ([first]) => first},
    {"name": "MD", "symbols": ["N", (lexer.has("ws") ? {type: "ws"} : ws), (lexer.has("times") ? {type: "times"} : times), (lexer.has("ws") ? {type: "ws"} : ws), "N"], "postprocess": ([first, , , , second]) => first * second},
    {"name": "MD", "symbols": ["N", (lexer.has("ws") ? {type: "ws"} : ws), (lexer.has("divide") ? {type: "divide"} : divide), (lexer.has("ws") ? {type: "ws"} : ws), "N"], "postprocess": ([first, , , , second]) => first / second},
    {"name": "AS", "symbols": ["N", (lexer.has("ws") ? {type: "ws"} : ws), (lexer.has("add") ? {type: "add"} : add), (lexer.has("ws") ? {type: "ws"} : ws), "N"], "postprocess": ([first, , , , second]) => first + second},
    {"name": "AS", "symbols": ["N", (lexer.has("ws") ? {type: "ws"} : ws), (lexer.has("minus") ? {type: "minus"} : minus), (lexer.has("ws") ? {type: "ws"} : ws), "N"], "postprocess": ([first, , , , second]) => first - second},
    {"name": "N", "symbols": [(lexer.has("number") ? {type: "number"} : number)], "postprocess": ([first]) => parseInt(first)}
]
  , ParserStart: "main"
}
if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
   module.exports = grammar;
} else {
   window.grammar = grammar;
}
})();
