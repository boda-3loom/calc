(function () { "use strict";
  /* One card per topic, one row per rule: the name on the left and the rule on the right. */
  var GROUPS = [
    { h: "Calculus rules", lede: "The limits and the differentiation rules that come up on every paper.", items: [
      { n: "The indeterminate forms", v: "$\\dfrac{0}{0},\\; \\dfrac{\\infty}{\\infty},\\; \\infty - \\infty,\\; 0 \\times \\infty,\\; 1^{\\infty},\\; \\infty^{0},\\; 0^{0}$" },
      { n: "Trigonometric limits", v: "$\\lim\\limits_{x \\to 0}\\dfrac{\\sin x}{x} = 1 \\quad \\lim\\limits_{x \\to 0}\\dfrac{1 - \\cos x}{x^{2}} = \\dfrac{1}{2}$" },
      { n: "The e limit", v: "$\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{a}{x}\\right)^{x} = e^{a}$" },
      { n: "From the definition", v: "$f'(x) = \\lim\\limits_{h \\to 0}\\dfrac{f(x + h) - f(x)}{h}$" },
      { n: "Power rule", v: "$(x^{n})' = n\\,x^{n-1}$" },
      { n: "Product and quotient", v: "$(uv)' = u'v + uv' \\qquad \\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^{2}}$" },
      { n: "Chain rule", v: "$\\dfrac{d}{dx}f(g(x)) = f'(g(x))\\,g'(x)$" }
    ]},
    { h: "The derivative table", lede: "Every standard derivative in one place. Where u appears it is a function of x, and the u' on the end is the chain rule.", items: [
      { n: "Sine, cosine, tangent", v: "$(\\sin u)' = \\cos u\\,u' \\quad (\\cos u)' = -\\sin u\\,u' \\quad (\\tan u)' = \\sec^{2}u\\,u'$" },
      { n: "Cotangent, secant, cosecant", v: "$(\\cot u)' = -\\csc^{2}u\\,u' \\quad (\\sec u)' = \\sec u\\tan u\\,u' \\quad (\\csc u)' = -\\csc u\\cot u\\,u'$" },
      { n: "Logarithm and exponentials", v: "$(\\ln u)' = \\dfrac{u'}{u} \\quad (e^{u})' = e^{u}u' \\quad (a^{u})' = a^{u}\\ln a\\,u'$" },
      { n: "Inverse trigonometric", v: "$(\\sin^{-1}u)' = \\dfrac{u'}{\\sqrt{1 - u^{2}}} \\quad (\\cos^{-1}u)' = \\dfrac{-u'}{\\sqrt{1 - u^{2}}} \\quad (\\tan^{-1}u)' = \\dfrac{u'}{1 + u^{2}}$" },
      { n: "Hyperbolic functions", v: "$\\sinh u = \\dfrac{e^{u} - e^{-u}}{2} \\quad \\cosh u = \\dfrac{e^{u} + e^{-u}}{2} \\quad \\tanh u = \\dfrac{\\sinh u}{\\cosh u}$" },
      { n: "Hyperbolic derivatives", v: "$(\\sinh u)' = \\cosh u\\,u' \\quad (\\cosh u)' = \\sinh u\\,u' \\quad (\\tanh u)' = \\operatorname{sech}^{2}u\\,u'$" },
      { n: "Hyperbolic identities", v: "$\\cosh^{2}u - \\sinh^{2}u = 1 \\quad \\sinh 2u = 2\\sinh u\\cosh u \\quad \\cosh 2u = \\cosh^{2}u + \\sinh^{2}u$" },
      { n: "Inverse hyperbolic", v: "$(\\sinh^{-1}u)' = \\dfrac{u'}{\\sqrt{u^{2} + 1}} \\quad (\\cosh^{-1}u)' = \\dfrac{u'}{\\sqrt{u^{2} - 1}} \\quad (\\tanh^{-1}u)' = \\dfrac{u'}{1 - u^{2}}$" }
    ]},
    { h: "L'Hôpital's rule", lede: "Only for 0/0 and infinity/infinity: the rule, when it is allowed, and how to reach those two forms from the other five.", items: [
      { n: "The rule", v: "$\\lim\\limits_{x \\to a}\\dfrac{f(x)}{g(x)} = \\lim\\limits_{x \\to a}\\dfrac{f'(x)}{g'(x)}$" },
      { n: "When it is allowed", v: "only after substitution gives $\\dfrac{0}{0}$ or $\\dfrac{\\infty}{\\infty}$; repeat it as long as each new ratio is still of one of those two forms" },
      { n: "The other indeterminate forms", v: "$0 \\times \\infty$ goes to $\\dfrac{0}{0}$ by writing $fg = \\dfrac{f}{1/g}$ ; $\\infty - \\infty$ by a common denominator ; $1^{\\infty}$, $\\infty^{0}$, $0^{0}$ by taking $\\ln$ first" }
    ]},
    { h: "The integration table", lede: "The derivative table read backwards, with the constant of integration on every line.", items: [
      { n: "The power formula", v: "$\\displaystyle\\int u^{n}\\,du = \\dfrac{u^{n+1}}{n+1} + C \\quad (n \\neq -1)$" },
      { n: "The logarithmic case", v: "$\\displaystyle\\int \\dfrac{du}{u} = \\ln|u| + C$" },
      { n: "The exponential", v: "$\\displaystyle\\int e^{u}\\,du = e^{u} + C \\quad \\int a^{u}\\,du = \\dfrac{a^{u}}{\\ln a} + C$" },
      { n: "By parts", v: "$\\displaystyle\\int u\\,dv = uv - \\int v\\,du$" },
      { n: "Sine and cosine", v: "$\\displaystyle\\int \\sin u\\,du = -\\cos u + C \\quad \\int \\cos u\\,du = \\sin u + C$" },
      { n: "Squares of secant and cosecant", v: "$\\displaystyle\\int \\sec^{2}u\\,du = \\tan u + C \\quad \\int \\csc^{2}u\\,du = -\\cot u + C$" },
      { n: "Secant and cosecant", v: "$\\displaystyle\\int \\sec u\\,du = \\ln|\\sec u + \\tan u| + C \\quad \\int \\csc u\\,du = \\ln|\\csc u - \\cot u| + C$" },
      { n: "Tangent and cotangent", v: "$\\displaystyle\\int \\tan u\\,du = \\ln|\\sec u| + C \\quad \\int \\cot u\\,du = \\ln|\\sin u| + C$" },
      { n: "The two inverse forms", v: "$\\displaystyle\\int \\dfrac{du}{a^{2} + u^{2}} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{u}{a} + C \\quad \\int \\dfrac{du}{\\sqrt{a^{2} - u^{2}}} = \\sin^{-1}\\dfrac{u}{a} + C$" },
      { n: "Product of a function and its derivative", v: "$\\displaystyle\\int f'(x)\\,f(x)^{n}\\,dx = \\dfrac{f(x)^{n+1}}{n+1} + C$ , the substitution rule read backwards" }
    ]},
    { h: "The geometry set", lede: "The straight line, the pair of lines, the circle, the parabola and the ellipse, in the forms the questions use.", items: [
      { n: "Distance between two points", v: "$d = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$" },
      { n: "The slope", v: "$m = \\dfrac{y_{2} - y_{1}}{x_{2} - x_{1}}$" },
      { n: "Distance from a point to a line", v: "$d = \\dfrac{|ax_{1} + by_{1} + c|}{\\sqrt{a^{2} + b^{2}}}$" },
      { n: "Forms of the straight line", v: "$y = mx + c \\quad y - y_{1} = m(x - x_{1}) \\quad \\dfrac{x}{a} + \\dfrac{y}{b} = 1 \\quad ax + by + c = 0$" },
      { n: "Parallel and perpendicular", v: "parallel when $m_{1} = m_{2}$ ; perpendicular when $m_{1}m_{2} = -1$ ; for $a_{1}x + b_{1}y + c_{1} = 0$ and $a_{2}x + b_{2}y + c_{2} = 0$ the pair is perpendicular when $a_{1}a_{2} + b_{1}b_{2} = 0$" },
      { n: "Angle between two lines", v: "$\\tan\\theta = \\left|\\dfrac{m_{1} - m_{2}}{1 + m_{1}m_{2}}\\right|$" },
      { n: "The pair of lines through the origin", v: "$ax^{2} + 2hxy + by^{2} = 0$ has $m_{1} + m_{2} = -\\dfrac{2h}{b}$ and $m_{1}m_{2} = \\dfrac{a}{b}$, and $\\tan\\theta = \\dfrac{2\\sqrt{h^{2} - ab}}{a + b}$" },
      { n: "The general pair of lines", v: "$ax^{2} + 2hxy + by^{2} + 2gx + 2fy + c = 0$ is a pair of lines when $abc + 2fgh - af^{2} - bg^{2} - ch^{2} = 0$" },
      { n: "The circle", v: "$(x - \\alpha)^{2} + (y - \\beta)^{2} = r^{2}$" },
      { n: "The circle in general form", v: "$x^{2} + y^{2} + 2gx + 2fy + c = 0$ has centre $(-g, -f)$ and radius $\\sqrt{g^{2} + f^{2} - c}$" },
      { n: "Tangent and tangent length", v: "at $(x_{1}, y_{1})$ on $x^{2} + y^{2} = r^{2}$ the tangent is $xx_{1} + yy_{1} = r^{2}$ ; the length of the tangent from a point is $\\sqrt{x_{1}^{2} + y_{1}^{2} - r^{2}}$" },
      { n: "The parabola in full", v: "$y^{2} = 4ax$: focus $(a, 0)$, directrix $x = -a$, latus rectum $4a$ ; $x^{2} = 4ay$: focus $(0, a)$, directrix $y = -a$" },
      { n: "The ellipse in full", v: "$a > b$: $c^{2} = a^{2} - b^{2}$, foci $(\\pm c, 0)$, $e = \\dfrac{c}{a}$, latus rectum $\\dfrac{2b^{2}}{a}$, directrices $x = \\pm\\dfrac{a}{e}$" }
    ]},
    { h: "The constants", lede: "The numbers that turn up in the answers, and the angles worth knowing by heart.", items: [
      { n: "Pi and e", v: "$\\pi = 3.14159 \\quad \\dfrac{22}{7} = 3.14286 \\quad e = 2.71828 \\quad \\pi^{2} = 9.8696$" },
      { n: "Logarithms", v: "$\\ln 2 = 0.6931 \\quad \\ln 3 = 1.0986 \\quad \\ln 5 = 1.6094 \\quad \\ln 10 = 2.3026 \\quad \\log_{10}e = 0.4343$" },
      { n: "Roots", v: "$\\sqrt{2} = 1.41421 \\quad \\sqrt{3} = 1.73205 \\quad \\sqrt{5} = 2.23607 \\quad \\sqrt{6} = 2.44949 \\quad \\sqrt{7} = 2.64575 \\quad \\sqrt{10} = 3.16228 \\quad \\sqrt{13} = 3.60555$" },
      { n: "Degrees and radians", v: "$180^{\\circ} = \\pi \\quad 1^{\\circ} = \\dfrac{\\pi}{180} \\quad 1 \\text{ rad} = 57.2958^{\\circ}$" },
      { n: "Standard angles", v: "$\\sin\\dfrac{\\pi}{6} = \\dfrac{1}{2} \\quad \\cos\\dfrac{\\pi}{6} = \\dfrac{\\sqrt{3}}{2} \\quad \\sin\\dfrac{\\pi}{4} = \\cos\\dfrac{\\pi}{4} = \\dfrac{\\sqrt{2}}{2} \\quad \\tan\\dfrac{\\pi}{3} = \\sqrt{3}$" }
    ]}
  ];
  window.renderFormulaPage = function (main, api) {
    var el = api.el, fmt = api.fmt;
    var head = el("section", "ch-head");
    head.innerHTML = '<span class="kicker">Quick review</span><h1>Formulas and constants</h1><div class="en">Every rule on one page</div><p>Six blocks: the calculus rules, the derivative table, L\'H\u00f4pital, the integration table, the geometry set and the constants. Each rule has its own row, so you can find one without reading the rest.</p>';
    main.appendChild(head);
    GROUPS.forEach(function (g, gi) {
      var card = el("section", "ftopic");
      var hd = el("div", "ftopic-head");
      hd.innerHTML =
        '<span class="ftopic-num">' + (gi + 1) + "</span>" +
        '<div class="ftopic-txt"><h2>' + g.h + "</h2>" + (g.lede ? "<p>" + g.lede + "</p>" : "") + "</div>" +
        '<span class="ftopic-count">' + g.items.length + (g.items.length === 1 ? " rule" : " rules") + "</span>";
      card.appendChild(hd);
      var tbl = el("div", "ftable");
      g.items.forEach(function (it) {
        var row = el("div", "frow");
        row.innerHTML = '<div class="fname">' + it.n + '</div><div class="fval">' + fmt(it.v) +
          (it.note ? '<span class="fnote-in">' + fmt(it.note) + "</span>" : "") + "</div>";
        tbl.appendChild(row);
      });
      card.appendChild(tbl);
      main.appendChild(card);
    });
  };
})();
