@{%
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
%}

# Pass your lexer object using the @lexer option:
@lexer lexer

main -> MD {% ([first]) => first %} | AS {% ([first]) => first %}

MD -> N %ws %times %ws N {% ([first, , , , second]) => first * second %}
      |N %ws %divide %ws N {% ([first, , , , second]) => first / second %}
AS -> N %ws %add %ws N {% ([first, , , , second]) => first + second %}
      | N %ws %minus %ws N {% ([first, , , , second]) => first - second %}

N -> %number {% ([first]) => parseInt(first) %}