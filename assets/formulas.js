(function () { "use strict";
  var GROUPS = [
    { h: "Limits", items: [
      { n: "The indeterminate forms", v: "$\\dfrac{0}{0},\\; \\dfrac{\\infty}{\\infty},\\; \\infty - \\infty,\\; 0 \\times \\infty,\\; 1^{\\infty},\\; \\infty^{0},\\; 0^{0}$" },
      { n: "Trigonometric limits", v: "$\\lim\\limits_{x \\to 0}\\dfrac{\\sin x}{x} = 1 \\quad \\lim\\limits_{x \\to 0}\\dfrac{1 - \\cos x}{x^{2}} = \\dfrac{1}{2}$" },
      { n: "The e limit", v: "$\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{a}{x}\\right)^{x} = e^{a}$" }
    ]},
    { h: "Differentiation", items: [
      { n: "From the definition", v: "$f'(x) = \\lim\\limits_{h \\to 0}\\dfrac{f(x + h) - f(x)}{h}$" },
      { n: "Power rule", v: "$(x^{n})' = n\\,x^{n-1}$" },
      { n: "Product and quotient", v: "$(uv)' = u'v + uv' \\qquad \\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^{2}}$" },
      { n: "Chain rule", v: "$\\dfrac{d}{dx}f(g(x)) = f'(g(x))\\,g'(x)$" }
    ]},
    { h: "Integration", items: [
      { n: "The power formula", v: "$\\displaystyle\\int u^{n}\\,du = \\dfrac{u^{n+1}}{n+1} + C \\quad (n \\neq -1)$" },
      { n: "The logarithmic case", v: "$\\displaystyle\\int \\dfrac{du}{u} = \\ln|u| + C$" },
      { n: "By parts", v: "$\\displaystyle\\int u\\,dv = uv - \\int v\\,du$" }
    ]},
    { h: "Analytical geometry", items: [
      { n: "Distance between two points", v: "$d = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$" },
      { n: "The slope", v: "$m = \\dfrac{y_{2} - y_{1}}{x_{2} - x_{1}}$" },
      { n: "Distance from a point to a line", v: "$d = \\dfrac{|ax_{1} + by_{1} + c|}{\\sqrt{a^{2} + b^{2}}}$" },
      { n: "The circle", v: "$(x - \\alpha)^{2} + (y - \\beta)^{2} = r^{2}$" },
      { n: "The parabola", v: "$y^{2} = 4ax$, focus $(a, 0)$, directrix $x = -a$" },
      { n: "The ellipse", v: "$\\dfrac{x^{2}}{a^{2}} + \\dfrac{y^{2}}{b^{2}} = 1$, $c^{2} = a^{2} - b^{2}$" }
    ]}
  ];
  window.renderFormulaPage = function (main, api) {
    var el = api.el, fmt = api.fmt;
    var head = el("section", "ch-head");
    head.innerHTML = "<h1>Formulas and constants</h1><div class=\"en\">Every rule on one page</div>";
    main.appendChild(head);
    GROUPS.forEach(function (g, gi) {
      var box = el("section", "quiz");
      var hd = el("div", "quiz-head");
      hd.appendChild(el("h3", null, g.h));
      box.appendChild(hd);
      var tbl = el("div", "ftable");
      g.items.forEach(function (it) {
        var row = el("div", "frow");
        row.innerHTML = '<span class="fname">' + it.n + "</span><span class=\"fval\">" + fmt(it.v) + "</span>" + (it.note ? '<span class="fnote">' + fmt(it.note) + "</span>" : "");
        tbl.appendChild(row);
      });
      box.appendChild(tbl);
      main.appendChild(box);
    });
  };
})();
