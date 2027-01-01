(window.EXAM = window.EXAM || []).push(
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 1} \\dfrac{x^{3} - 1}{x - 1}$.",
    o: ["$1$", "$3$", "$0$", "$\\dfrac{1}{3}$"],
    a: 1,
    e: "Substitution gives $\\frac{0}{0}$. Factor: $x^{3} - 1 = (x - 1)(x^{2} + x + 1)$, cancel, and the limit is $1 + 1 + 1 = 3$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos x}{x}$.",
    o: ["$0$", "$1$", "$\\dfrac{1}{2}$", "$\\infty$"],
    a: 0,
    e: "Multiply top and bottom by $1 + \\cos x$: the top becomes $\\sin^{2}x$, so the expression is $\\dfrac{\\sin^{2}x}{x(1 + \\cos x)}$, which goes to $0 \\cdot \\dfrac{1}{2} = 0$ because $\\dfrac{\\sin x}{x} \\to 1$ and a factor $\\sin x \\to 0$ remains."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to \\infty} \\dfrac{3x^{2} - 5}{x^{2} + x}$.",
    o: ["$3$", "$0$", "$\\infty$", "$-5$"],
    a: 0,
    e: "The degrees are equal, so the limit is the ratio of the leading coefficients: $\\dfrac{3}{1} = 3$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 4} \\dfrac{\\sqrt{x} - 2}{x - 4}$.",
    o: ["$\\dfrac{1}{4}$", "$\\dfrac{1}{2}$", "$0$", "$4$"],
    a: 0,
    e: "Multiply by the conjugate $\\sqrt{x} + 2$: the top becomes $x - 4$, it cancels with the bottom, and the limit is $\\dfrac{1}{\\sqrt{4} + 2} = \\dfrac{1}{4}$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\tan 3x}{x}$.",
    o: ["$3$", "$1$", "$\\dfrac{1}{3}$", "$0$"],
    a: 0,
    e: "Write $\\dfrac{\\tan 3x}{x} = 3 \\cdot \\dfrac{\\tan 3x}{3x}$, and $\\dfrac{\\tan u}{u} \\to 1$, so the limit is 3."
  },
  {
    ch: "calc",
    q: "The range of $f(x) = x^{2} + 2$ is",
    o: ["$[2, \\infty)$", "$[0, \\infty)$", "$(-\\infty, \\infty)$", "$(2, \\infty)$"],
    a: 0,
    e: "$x^{2} \\geq 0$, so $x^{2} + 2 \\geq 2$, and the value 2 is reached at $x = 0$. So the range is $[2, \\infty)$, closed at 2."
  },
  {
    ch: "calc",
    q: "The domain of $f(x) = \\ln(x - 1)$ is",
    o: ["$(1, \\infty)$", "$[1, \\infty)$", "$(-\\infty, 1)$", "$\\mathbb{R}$"],
    a: 0,
    e: "The logarithm needs a strictly positive argument: $x - 1 > 0$, so $x > 1$. The end is open because at $x = 1$ the log is $\\ln 0$, which does not exist."
  },
  {
    ch: "calc",
    q: "The inverse of $f(x) = \\dfrac{x}{x + 1}$ is",
    o: ["$\\dfrac{x}{1 - x}$", "$\\dfrac{x}{x - 1}$", "$\\dfrac{1 - x}{x}$", "$x + \\dfrac{1}{x}$"],
    a: 0,
    e: "Write $y = \\dfrac{x}{x + 1}$ and solve: $y(x + 1) = x$, so $yx + y = x$, so $x(1 - y) = -y$ and $x = \\dfrac{y}{1 - y}$. Hence $f^{-1}(x) = \\dfrac{x}{1 - x}$."
  },
  {
    ch: "calc",
    q: "Which of these functions is continuous at $x = 0$?",
    o: ["$|x|$", "$\\dfrac{1}{x}$", "$\\dfrac{x^{2} - 1}{x}$", "$\\tan x$"],
    a: 0,
    e: "$|x|$ is defined at 0, its limit from both sides is 0, and that equals the value, so it is continuous there. The other three are undefined at 0, so continuity fails at the first condition."
  },
  {
    ch: "calc",
    q: "The derivative of $y = 3x^{2} - 5x + 2$ is",
    o: ["$6x - 5$", "$6x - 5x$", "$6x + 2$", "$3x - 5$"],
    a: 0,
    e: "Differentiate term by term: $(3x^{2})' = 6x$, $(-5x)' = -5$, and the constant gives 0. So $6x - 5$."
  },
  {
    ch: "calc",
    q: "The derivative of $y = \\cos 2x$ is",
    o: ["$-2\\sin 2x$", "$2\\sin 2x$", "$-\\sin 2x$", "$-2\\cos 2x$"],
    a: 0,
    e: "The derivative of cosine is minus sine, and the chain rule multiplies by the derivative of $2x$, which is 2. So $y' = -2\\sin 2x$."
  },
  {
    ch: "calc",
    q: "The derivative of $y = x^{2}e^{x}$ is",
    o: ["$e^{x}\\left(x^{2} + 2x\\right)$", "$2xe^{x}$", "$x^{2}e^{x}$", "$e^{x}\\left(x^{2} - 2x\\right)$"],
    a: 0,
    e: "Product rule: $u'v + uv' = 2x e^{x} + x^{2}e^{x} = e^{x}\\left(x^{2} + 2x\\right)$."
  },
  {
    ch: "calc",
    q: "The derivative of $y = \\dfrac{\\ln x}{x}$ is",
    o: ["$\\dfrac{1 - \\ln x}{x^{2}}$", "$\\dfrac{\\ln x - 1}{x^{2}}$", "$\\dfrac{1}{x^{2}}$", "$\\dfrac{1 + \\ln x}{x^{2}}$"],
    a: 0,
    e: "Quotient rule with $u = \\ln x$, $v = x$: $\\dfrac{\\frac{1}{x} \\cdot x - \\ln x \\cdot 1}{x^{2}} = \\dfrac{1 - \\ln x}{x^{2}}$."
  },
  {
    ch: "calc",
    q: "The derivative of $y = \\sqrt{x^{2} + 1}$ is",
    o: ["$\\dfrac{x}{\\sqrt{x^{2} + 1}}$", "$\\dfrac{1}{2\\sqrt{x^{2} + 1}}$", "$\\dfrac{2x}{\\sqrt{x^{2} + 1}}$", "$\\dfrac{1}{\\sqrt{x^{2} + 1}}$"],
    a: 0,
    e: "Write $y = \\left(x^{2} + 1\\right)^{1/2}$ and use the chain rule: $\\dfrac{1}{2}\\left(x^{2} + 1\\right)^{-1/2} \\cdot 2x = \\dfrac{x}{\\sqrt{x^{2} + 1}}$."
  },
  {
    ch: "calc",
    q: "If $y = \\sin x$, then $y'' = $",
    o: ["$-\\sin x$", "$\\sin x$", "$-\\cos x$", "$\\cos x$"],
    a: 0,
    e: "$y' = \\cos x$, and differentiating again gives $y'' = -\\sin x$."
  },
  {
    ch: "calc",
    q: "If $x^{3} + y^{3} = 6xy$, then $\\dfrac{dy}{dx} = $",
    o: ["$\\dfrac{2y - x^{2}}{y^{2} - 2x}$", "$\\dfrac{x^{2} - 2y}{y^{2} - 2x}$", "$\\dfrac{2y + x^{2}}{y^{2} + 2x}$", "$\\dfrac{x^{2}}{y^{2}}$"],
    a: 0,
    e: "Differentiate implicitly: $3x^{2} + 3y^{2}y' = 6y + 6xy'$. Collect the $y'$ terms: $y'\\left(3y^{2} - 6x\\right) = 6y - 3x^{2}$, so $y' = \\dfrac{2y - x^{2}}{y^{2} - 2x}$."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int \\left(3x^{2} - 2x + 1\\right)dx = $",
    o: ["$x^{3} - x^{2} + x + C$", "$6x - 2 + C$", "$x^{3} - 2x^{2} + x + C$", "$3x^{3} - x^{2} + x + C$"],
    a: 0,
    e: "Integrate term by term: $3 \\cdot \\dfrac{x^{3}}{3} = x^{3}$, $2 \\cdot \\dfrac{x^{2}}{2} = x^{2}$, and $x$ stays $x$. So $x^{3} - x^{2} + x + C$."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int x\\,e^{x^{2}}dx = $",
    o: ["$\\dfrac{e^{x^{2}}}{2} + C$", "$e^{x^{2}} + C$", "$2xe^{x^{2}} + C$", "$x^{2}e^{x^{2}} + C$"],
    a: 0,
    e: "Let $u = x^{2}$, so $du = 2x\\,dx$ and $x\\,dx = \\dfrac{du}{2}$. The integral is $\\dfrac{1}{2}\\int e^{u}du = \\dfrac{e^{x^{2}}}{2} + C$."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int \\dfrac{dx}{x + 2} = $",
    o: ["$\\ln|x + 2| + C$", "$\\ln(x + 2) + C$ only", "$\\dfrac{-1}{(x + 2)^{2}} + C$", "$\\dfrac{(x + 2)^{2}}{2} + C$"],
    a: 0,
    e: "With $u = x + 2$, $du = dx$, the integral is $\\int \\dfrac{du}{u} = \\ln|u| + C$. The absolute value keeps it valid when $x + 2$ is negative."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int_{1}^{e} \\dfrac{dx}{x} = $",
    o: ["$1$", "$e$", "$e - 1$", "$\\dfrac{1}{e}$"],
    a: 0,
    e: "An antiderivative is $\\ln|x|$, so the value is $\\ln e - \\ln 1 = 1 - 0 = 1$."
  },
  {
    ch: "geo",
    q: "The distance from $(1, -2)$ to the line $3x - 4y + 5 = 0$ is",
    o: ["$\\dfrac{16}{5}$", "$\\dfrac{6}{5}$", "$\\dfrac{16}{25}$", "$4$"],
    a: 0,
    e: "$d = \\dfrac{|3(1) - 4(-2) + 5|}{\\sqrt{9 + 16}} = \\dfrac{|3 + 8 + 5|}{5} = \\dfrac{16}{5}$."
  },
  {
    ch: "geo",
    q: "The slope of the line through $(-2, 3)$ and $(4, -1)$ is",
    o: ["$-\\dfrac{2}{3}$", "$\\dfrac{2}{3}$", "$-\\dfrac{3}{2}$", "$-\\dfrac{1}{6}$"],
    a: 0,
    e: "$m = \\dfrac{-1 - 3}{4 - (-2)} = \\dfrac{-4}{6} = -\\dfrac{2}{3}$."
  },
  {
    ch: "geo",
    q: "The line through the origin perpendicular to $2x + y = 5$ is",
    o: ["$y = \\dfrac{x}{2}$", "$y = -2x$", "$y = 2x$", "$y = -\\dfrac{x}{2}$"],
    a: 0,
    e: "The slope of $2x + y = 5$ is $-2$, so the perpendicular slope is $\\dfrac{1}{2}$. Through the origin that gives $y = \\dfrac{x}{2}$."
  },
  {
    ch: "geo",
    q: "The circle with centre $(2, -1)$ and radius $4$ has the equation",
    o: ["$(x - 2)^{2} + (y + 1)^{2} = 16$", "$(x + 2)^{2} + (y - 1)^{2} = 16$", "$(x - 2)^{2} + (y - 1)^{2} = 4$", "$(x - 2)^{2} + (y + 1)^{2} = 4$"],
    a: 0,
    e: "The standard form is $(x - \\alpha)^{2} + (y - \\beta)^{2} = r^{2}$ with centre $(\\alpha, \\beta)$. With $(2, -1)$ and $r = 4$ that is $(x - 2)^{2} + (y + 1)^{2} = 16$."
  },
  {
    ch: "geo",
    q: "The circle $x^{2} + y^{2} + 4x - 6y - 3 = 0$ has",
    o: ["centre $(-2, 3)$ and radius $4$", "centre $(2, -3)$ and radius $4$", "centre $(-2, 3)$ and radius $16$", "centre $(4, -6)$ and radius $3$"],
    a: 0,
    e: "$2g = 4$ gives $g = 2$ and $2f = -6$ gives $f = -3$, so the centre is $(-2, 3)$. The radius is $\\sqrt{4 + 9 + 3} = \\sqrt{16} = 4$."
  },
  {
    ch: "geo",
    q: "The value of $c$ for which the line $y = x + c$ touches the circle $x^{2} + y^{2} = 8$ is",
    o: ["$c = \\pm 4$", "$c = \\pm 8$", "$c = \\pm 2$", "$c = \\pm \\sqrt{8}$"],
    a: 0,
    e: "The distance from the centre $(0,0)$ to $x - y + c = 0$ must equal the radius $2\\sqrt{2}$: $\\dfrac{|c|}{\\sqrt{2}} = 2\\sqrt{2}$, so $|c| = 4$ and $c = \\pm 4$."
  },
  {
    ch: "geo",
    q: "The slopes of the two lines $x^{2} + xy - 6y^{2} = 0$ are",
    o: ["$\\dfrac{1}{2}$ and $-\\dfrac{1}{3}$", "$2$ and $-3$", "$-\\dfrac{1}{2}$ and $\\dfrac{1}{3}$", "$\\dfrac{1}{2}$ and $\\dfrac{1}{3}$"],
    a: 0,
    e: "Factor: $(x + 3y)(x - 2y) = 0$, so the lines are $x = -3y$ and $x = 2y$, that is $y = -\\dfrac{x}{3}$ and $y = \\dfrac{x}{2}$. The slopes are $\\dfrac{1}{2}$ and $-\\dfrac{1}{3}$."
  },
  {
    ch: "geo",
    q: "The pair of lines $x^{2} + 2xy - y^{2} = 0$ is",
    o: ["perpendicular", "parallel", "coincident", "at $45^{\\circ}$"],
    a: 0,
    e: "Here $a = 1$ and $b = -1$, so $a + b = 0$, which is exactly the condition for the two lines to be perpendicular."
  },
  {
    ch: "geo",
    q: "The focus of the parabola $y^{2} = -4x$ is",
    o: ["$(-1, 0)$", "$(1, 0)$", "$(0, -1)$", "$(-4, 0)$"],
    a: 0,
    e: "This is $y^{2} = -4ax$ with $4a = 4$, so $a = 1$ and the parabola opens to the left. The focus is $(-a, 0) = (-1, 0)$ and the directrix is $x = 1$."
  },
  {
    ch: "geo",
    q: "The directrix of the parabola $x^{2} = 12y$ is",
    o: ["$y = -3$", "$y = 3$", "$x = -3$", "$y = -12$"],
    a: 0,
    e: "$x^{2} = 4ay$ with $4a = 12$, so $a = 3$ and the parabola opens upwards. The focus is $(0, 3)$ and the directrix is $y = -a = -3$."
  },
  {
    ch: "geo",
    q: "The vertex of the parabola $x^{2} - 4x - 8y + 4 = 0$ is",
    o: ["$(2, 0)$", "$(-2, 0)$", "$(2, 4)$", "$(0, 2)$"],
    a: 0,
    e: "Rearrange and complete the square: $x^{2} - 4x = 8y - 4$, so $(x - 2)^{2} - 4 = 8y - 4$, giving $(x - 2)^{2} = 8y$. The vertex is $(2, 0)$, with $4a = 8$ so $a = 2$, focus $(2, 2)$ and directrix $y = -2$."
  },
  {
    ch: "geo",
    q: "For the ellipse $\\dfrac{x^{2}}{100} + \\dfrac{y^{2}}{36} = 1$, the eccentricity is",
    o: ["$\\dfrac{4}{5}$", "$\\dfrac{3}{5}$", "$\\dfrac{4}{3}$", "$\\dfrac{5}{4}$"],
    a: 0,
    e: "$a = 10$ and $b = 6$, so $c^{2} = 100 - 36 = 64$ and $c = 8$. Then $e = \\dfrac{c}{a} = \\dfrac{8}{10} = \\dfrac{4}{5}$."
  },
  {
    ch: "geo",
    q: "The ellipse $9x^{2} + 25y^{2} = 225$ has its foci at",
    o: ["$(\\pm 4, 0)$", "$(0, \\pm 4)$", "$(\\pm 5, 0)$", "$(\\pm 3, 0)$"],
    a: 0,
    e: "Divide by 225: $\\dfrac{x^{2}}{25} + \\dfrac{y^{2}}{9} = 1$. Then $a = 5$, $b = 3$ and $c^{2} = 25 - 9 = 16$, so $c = 4$ and the foci are $(\\pm 4, 0)$ on the horizontal major axis."
  },
  {
    ch: "geo",
    q: "The length of the latus rectum of $\\dfrac{x^{2}}{16} + \\dfrac{y^{2}}{9} = 1$ is",
    o: ["$\\dfrac{9}{2}$", "$\\dfrac{9}{4}$", "$\\dfrac{16}{3}$", "$6$"],
    a: 0,
    e: "For an ellipse the latus rectum is $\\dfrac{2b^{2}}{a}$ with $b = 3$ and $a = 4$: $\\dfrac{2 \\cdot 9}{4} = \\dfrac{9}{2}$."
  },
  {
    ch: "geo",
    q: "The ellipse with foci $(\\pm 2, 0)$ and $a = 3$ has the equation",
    o: ["$\\dfrac{x^{2}}{9} + \\dfrac{y^{2}}{5} = 1$", "$\\dfrac{x^{2}}{9} + \\dfrac{y^{2}}{4} = 1$", "$\\dfrac{x^{2}}{5} + \\dfrac{y^{2}}{9} = 1$", "$\\dfrac{x^{2}}{9} - \\dfrac{y^{2}}{5} = 1$"],
    a: 0,
    e: "$c = 2$ and $a = 3$, so $b^{2} = a^{2} - c^{2} = 9 - 4 = 5$. The foci are on the $x$-axis, so the larger denominator is under $x^{2}$: $\\dfrac{x^{2}}{9} + \\dfrac{y^{2}}{5} = 1$."
  },
  {
    ch: "geo",
    q: "The major axis of the ellipse $4x^{2} + 9y^{2} = 36$ lies along",
    o: ["the $x$-axis, with length 6", "the $y$-axis, with length 6", "the $x$-axis, with length 3", "the $y$-axis, with length 4"],
    a: 0,
    e: "Divide by 36: $\\dfrac{x^{2}}{9} + \\dfrac{y^{2}}{4} = 1$, so $a = 3$ under $x$ and $b = 2$ under $y$. The larger denominator is under $x^{2}$, so the major axis is horizontal with length $2a = 6$."
  },
  {
    ch: "geo",
    q: "The point $(4, 3)$ lies on which circle?",
    o: ["$x^{2} + y^{2} = 25$", "$x^{2} + y^{2} = 7$", "$(x - 4)^{2} + (y - 3)^{2} = 1$", "$x^{2} + y^{2} = 49$"],
    a: 0,
    e: "$4^{2} + 3^{2} = 16 + 9 = 25$, so the point is on the circle of radius 5 about the origin. The others give 25 against 7, against 0 and against 49."
  },
  {
    ch: "geo",
    q: "The equation of the pair of lines through the origin with slopes $1$ and $-2$ is",
    o: ["$y^{2} + xy - 2x^{2} = 0$", "$y^{2} - xy - 2x^{2} = 0$", "$y^{2} + xy + 2x^{2} = 0$", "$y^{2} - 3xy + 2x^{2} = 0$"],
    a: 0,
    e: "The lines are $y = x$ and $y = -2x$, so the pair is $(y - x)(y + 2x) = 0$, which expands to $y^{2} + 2xy - xy - 2x^{2} = y^{2} + xy - 2x^{2} = 0$."
  },
  {
    ch: "calc",
    q: "The function $f(x) = \\dfrac{1}{x}$ is continuous",
    o: ["everywhere except at $x = 0$", "everywhere", "only for $x > 0$", "nowhere"],
    a: 0,
    e: "It is a rational function, so it is continuous wherever it is defined, and it is undefined at $x = 0$ because of the division by zero. So it is continuous on $\\mathbb{R} \\setminus \\{0\\}$."
  },
  {
    ch: "calc",
    q: "If $f(x) = x^{2} + 1$ and $g(x) = \\sqrt{x}$, then $(f \\circ g)(9) = $",
    o: ["$10$", "$4$", "$\\sqrt{10}$", "$82$"],
    a: 0,
    e: "$(f \\circ g)(9) = f(g(9)) = f(3) = 3^{2} + 1 = 10$. The other order gives $g(82) = \\sqrt{82}$, which is different."
  }
);
