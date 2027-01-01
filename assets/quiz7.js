window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch7 = [
  {
    q: "The equation $ax^{2} + 2hxy + by^{2} = 0$ represents two distinct real lines when",
    o: ["$h^{2} - ab > 0$", "$h^{2} - ab = 0$", "$h^{2} - ab < 0$", "$a + b = 0$"],
    a: 0,
    e: "Dividing by $x^{2}$ gives the quadratic $bm^{2} + 2hm + a = 0$ in the slope. It has two distinct real roots exactly when its discriminant $4h^{2} - 4ab$ is positive, that is $h^{2} - ab > 0$."
  },
  {
    q: "The two lines represented by $x^{2} - 5xy + 6y^{2} = 0$ have slopes",
    fig: FIG.frame({ minx: -2, maxx: 2, miny: -6, maxy: 6, step: 1, items: [FIG.pair({ minx: -2, maxx: 2, lines: [{ m: 3 }, { m: 2, c: "#c08a2e" }] }), FIG.text([0.9, 5], "y = 3x", "#0f766e", 0, 0), FIG.text([1.5, 3.6], "y = 2x", "#c08a2e", 0, 0)] }),
    figCap: "The pair separates into y = 3x and y = 2x, so the slopes are 2 and 3.",
    o: ["$\\dfrac{1}{2}$ and $\\dfrac{1}{3}$", "$2$ and $3$", "$-\\dfrac{1}{2}$ and $-\\dfrac{1}{3}$", "$\\dfrac{1}{2}$ and $-\\dfrac{1}{3}$"],
    a: 0,
    e: "Factor: $(x - 2y)(x - 3y) = 0$, so the lines are $x = 2y$ and $x = 3y$, that is $y = \\dfrac{x}{2}$ and $y = \\dfrac{x}{3}$. Their slopes are $\\dfrac{1}{2}$ and $\\dfrac{1}{3}$."
  },
  {
    q: "The pair of lines $ax^{2} + 2hxy + by^{2} = 0$ is perpendicular when",
    o: ["$a + b = 0$", "$a - b = 0$", "$h = 0$", "$h^{2} = ab$"],
    a: 0,
    e: "Perpendicular needs $m_{1}m_{2} = -1$, and the product of the roots is $\\dfrac{a}{b}$. So $\\dfrac{a}{b} = -1$, which is $a + b = 0$."
  },
  {
    q: "The angle between the lines $x^{2} - y^{2} = 0$ is",
    fig: FIG.frame({ minx: -3, maxx: 3, miny: -3, maxy: 3, step: 1, items: [FIG.pair({ minx: -3, maxx: 3, lines: [{ m: 1 }, { m: -1, c: "#c08a2e" }] }), FIG.text([2.4, 2.2], "y = x", "#0f766e", 0, 0), FIG.text([2.4, -2.2], "y = −x", "#c08a2e", 0, 0)] }),
    figCap: "x² − y² = 0 gives y = x and y = −x, and the angle between them is 90°.",
    o: ["$90^{\\circ}$", "$45^{\\circ}$", "$60^{\\circ}$", "$0^{\\circ}$"],
    a: 0,
    e: "$x^{2} - y^{2} = (x - y)(x + y) = 0$, so the lines are $y = x$ and $y = -x$, of slopes $1$ and $-1$. Their product is $-1$, so they are perpendicular."
  },
  {
    q: "The equation $x^{2} + 2xy + y^{2} = 0$ represents",
    fig: FIG.frame({ minx: -3, maxx: 3, miny: -3, maxy: 3, step: 1, items: [FIG.pair({ minx: -3, maxx: 3, lines: [{ m: -1 }] }), FIG.text([1.6, -1.6], "y = −x", "#0f766e", 0, -0.9)] }),
    figCap: "The left side is (x + y)², so the equation is the single line y = −x taken twice.",
    o: ["two distinct lines", "two coincident lines", "no real lines", "a circle"],
    a: 1,
    e: "Here $a = 1$, $2h = 2$ so $h = 1$, and $b = 1$. Then $h^{2} - ab = 1 - 1 = 0$, so the quadratic in the slope has a repeated root: the equation is $(x + y)^{2} = 0$, which is the single line $x + y = 0$ counted twice."
  },
  {
    q: "The general equation $ax^{2} + 2hxy + by^{2} + 2gx + 2fy + c = 0$ represents a pair of lines when",
    o: ["$abc + 2fgh - af^{2} - bg^{2} - ch^{2} = 0$", "$h^{2} = ab$", "$a + b = 0$", "$g = f = 0$"],
    a: 0,
    e: "That is the condition for the general second-degree equation to split into two linear factors. The other three answers are conditions on a pair of lines through the origin, or on them being perpendicular, not on the general equation."
  },
  {
    q: "The pair of lines $6x^{2} + xy - y^{2} = 0$ has slopes",
    fig: FIG.frame({ minx: -3, maxx: 3, miny: -6, maxy: 6, step: 1, items: [FIG.pair({ minx: -3, maxx: 3, lines: [{ m: 3 }, { m: -0.5, c: "#c08a2e" }] }), FIG.text([1.4, 4.6], "y = 3x", "#0f766e", 0, 0), FIG.text([2.2, -1.2], "y = −x/2", "#c08a2e", 0, 0)] }),
    figCap: "The pair factors into (3x − y)(2x + y) = 0, so the slopes are 3 and −1/2.",
    o: ["$3$ and $-2$", "$-3$ and $2$", "$6$ and $-1$", "$\\dfrac{1}{3}$ and $-\\dfrac{1}{2}$"],
    a: 0,
    e: "Factor: $(3x - y)(2x + y) = 0$, so $y = 3x$ and $y = -2x$. Check with the coefficients: the sum of the slopes is $-\\dfrac{2h}{b} = -\\dfrac{1}{-1} = 1$, and $3 - 2 = 1$."
  },
  {
    q: "The pair of lines $x^{2} - 4xy + y^{2} = 0$ meets at an angle of",
    fig: FIG.frame({ minx: -2, maxx: 2, miny: -6, maxy: 6, step: 1, items: [FIG.pair({ minx: -2, maxx: 2, lines: [{ m: 3.732 }, { m: 0.268, c: "#c08a2e" }] }), FIG.text([0.6, 5], "slope 2 + √3", "#0f766e", 0, 0), FIG.text([1.2, 1.2], "slope 2 − √3", "#c08a2e", 0, 0)] }),
    figCap: "The two slopes are 2 ± √3, and the angle between them works out to 60°.",
    o: ["$60^{\\circ}$", "$30^{\\circ}$", "$45^{\\circ}$", "$90^{\\circ}$"],
    a: 0,
    e: "$a = 1$, $b = 1$, $h = -2$, so $\\tan\\theta = \\dfrac{2\\sqrt{4 - 1}}{|1 + 1|} = \\sqrt{3}$, and $\\theta = 60^{\\circ}$."
  },
  {
    q: "The pair of lines through the origin with slopes $2$ and $3$ has the equation",
    o: ["$y^{2} - 5xy + 6x^{2} = 0$", "$y^{2} + 5xy + 6x^{2} = 0$", "$y^{2} - 5xy - 6x^{2} = 0$", "$y^{2} - 6xy + 5x^{2} = 0$"],
    a: 0,
    e: "The lines are $y = 2x$ and $y = 3x$, so the pair is $(y - 2x)(y - 3x) = 0$, which expands to $y^{2} - 5xy + 6x^{2} = 0$."
  },
  {
    q: "Which of these pairs of lines is perpendicular?",
    o: ["$x^{2} - y^{2} = 0$", "$x^{2} - 3xy + y^{2} = 0$", "$x^{2} + 4xy + y^{2} = 0$", "$x^{2} + 2xy + y^{2} = 0$"],
    a: 0,
    e: "Perpendicular needs $a + b = 0$. For $x^{2} - y^{2} = 0$ that is $1 - 1 = 0$, so it is perpendicular. The other three have $a + b$ equal to 2, 2 and 2, so none of them is."
  }
];
