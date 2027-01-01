window.EXAM = [
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 2} \\dfrac{x^{2} - 4}{x - 2}$.",
    o: ["$0$", "$2$", "$4$", "It does not exist"],
    a: 2,
    e: "Substitution gives $\\frac{0}{0}$. Factor the top as $(x - 2)(x + 2)$, cancel, and the limit is $x + 2$ at $x = 2$, which is 4."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sqrt{x + 4} - 2}{x}$.",
    o: ["$\\dfrac{1}{4}$", "$\\dfrac{1}{2}$", "$4$", "$0$"],
    a: 0,
    e: "Multiply by the conjugate $\\sqrt{x + 4} + 2$: the top becomes $x$, it cancels, and the limit is $\\dfrac{1}{\\sqrt{4} + 2} = \\dfrac{1}{4}$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to \\infty} \\dfrac{5x^{3} + 2x}{2x^{3} - x^{2}}$.",
    o: ["$\\dfrac{5}{2}$", "$0$", "$\\infty$", "$5$"],
    a: 0,
    e: "The degrees are equal, so the limit is the ratio of the leading coefficients: $\\dfrac{5}{2}$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sin 4x}{3x}$.",
    o: ["$\\dfrac{4}{3}$", "$\\dfrac{3}{4}$", "$1$", "$12$"],
    a: 0,
    e: "Write it as $\\dfrac{4}{3} \\cdot \\dfrac{\\sin 4x}{4x}$, and the standard limit sends the fraction to 1, leaving $\\dfrac{4}{3}$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{2}{x}\\right)^{3x}$.",
    o: ["$e^{6}$", "$e^{2}$", "$e^{3}$", "$6e$"],
    a: 0,
    e: "$\\left(1 + \\dfrac{2}{x}\\right)^{3x} = \\left[\\left(1 + \\dfrac{2}{x}\\right)^{x}\\right]^{3} \\to \\left(e^{2}\\right)^{3} = e^{6}$."
  },
  {
    ch: "calc",
    q: "The domain of $f(x) = \\sqrt{x - 5}$ is",
    o: ["$[5, \\infty)$", "$(5, \\infty)$", "$(-\\infty, 5]$", "$\\mathbb{R}$"],
    a: 0,
    e: "The root needs $x - 5 \\geq 0$, and $x = 5$ is allowed because $\\sqrt{0} = 0$. So the domain is $[5, \\infty)$, closed at 5."
  },
  {
    ch: "calc",
    q: "The domain of $f(x) = \\dfrac{1}{x^{2} - 9}$ is",
    o: ["$\\mathbb{R} \\setminus \\{\\pm 3\\}$", "$\\mathbb{R} \\setminus \\{3\\}$", "$\\mathbb{R} \\setminus \\{9\\}$", "$\\mathbb{R}$"],
    a: 0,
    e: "The denominator vanishes when $x^{2} = 9$, that is at $x = 3$ and $x = -3$. Both are excluded, so the domain is all the reals except those two."
  },
  {
    ch: "calc",
    q: "The function $f(x) = x^{3} + x$ is",
    o: ["odd", "even", "neither", "both even and odd"],
    a: 0,
    e: "$f(-x) = (-x)^{3} + (-x) = -x^{3} - x = -f(x)$, which is the definition of odd."
  },
  {
    ch: "calc",
    q: "The inverse of $f(x) = 2x + 3$ is",
    o: ["$\\dfrac{x - 3}{2}$", "$\\dfrac{x + 3}{2}$", "$2x - 3$", "$\\dfrac{1}{2x + 3}$"],
    a: 0,
    e: "Write $y = 2x + 3$, swap and solve: $x = 2y + 3$, so $y = \\dfrac{x - 3}{2}$. Check: $2 \\cdot \\dfrac{x - 3}{2} + 3 = x$."
  },
  {
    ch: "calc",
    q: "The function $f(x) = \\dfrac{x^{2} - 9}{x - 3}$ at $x = 3$ has",
    o: ["a removable discontinuity", "a jump discontinuity", "an infinite discontinuity", "no discontinuity"],
    a: 0,
    e: "It is undefined at 3, but the expression equals $x + 3$ everywhere else, so the limit is 6. A missing point with a finite limit is removable."
  },
  {
    ch: "calc",
    q: "The derivative of $y = x^{5} - 2x^{2}$ is",
    o: ["$5x^{4} - 4x$", "$5x^{4} - 2x$", "$x^{4} - 4x$", "$5x^{5} - 4x^{2}$"],
    a: 0,
    e: "Power rule on each term: $(x^{5})' = 5x^{4}$ and $(2x^{2})' = 4x$. So $5x^{4} - 4x$."
  },
  {
    ch: "calc",
    q: "The derivative of $y = \\sin^{2}x$ is",
    o: ["$2\\sin x\\cos x$", "$2\\cos x$", "$\\cos^{2}x$", "$-2\\sin x\\cos x$"],
    a: 0,
    e: "Chain rule with $u = \\sin x$: $y' = 2\\sin x \\cdot \\cos x$. That is also $\\sin 2x$ by the double-angle identity."
  },
  {
    ch: "calc",
    q: "The derivative of $y = \\ln 3x$ is",
    o: ["$\\dfrac{1}{x}$", "$\\dfrac{3}{x}$", "$\\dfrac{1}{3x}$", "$3\\ln 3x$"],
    a: 0,
    e: "$\\ln 3x = \\ln 3 + \\ln x$, and $\\ln 3$ is constant, so the derivative is $\\dfrac{1}{x}$. With the chain rule: $\\dfrac{3}{3x} = \\dfrac{1}{x}$, the same."
  },
  {
    ch: "calc",
    q: "The derivative of $y = e^{3x}$ is",
    o: ["$3e^{3x}$", "$e^{3x}$", "$3xe^{3x}$", "$e^{3}$"],
    a: 0,
    e: "$\\dfrac{d}{dx}e^{u} = e^{u}u'$ with $u = 3x$, so $y' = 3e^{3x}$."
  },
  {
    ch: "calc",
    q: "The derivative of $y = \\left(x^{2} + 1\\right)^{5}$ is",
    o: ["$10x\\left(x^{2} + 1\\right)^{4}$", "$5\\left(x^{2} + 1\\right)^{4}$", "$10x\\left(x^{2} + 1\\right)^{5}$", "$2x\\left(x^{2} + 1\\right)^{4}$"],
    a: 0,
    e: "Chain rule: the outside power gives $5\\left(x^{2} + 1\\right)^{4}$, and the inside gives $2x$. Multiply: $10x\\left(x^{2} + 1\\right)^{4}$."
  },
  {
    ch: "calc",
    q: "If $x^{2} + xy = 6$, then $\\dfrac{dy}{dx} = $",
    o: ["$-\\dfrac{2x + y}{x}$", "$-\\dfrac{2x}{y}$", "$\\dfrac{2x + y}{x}$", "$-\\dfrac{y}{2x}$"],
    a: 0,
    e: "Differentiate implicitly: $2x + y + x\\dfrac{dy}{dx} = 0$ (the product $xy$ gives $y + x y'$). Then $\\dfrac{dy}{dx} = -\\dfrac{2x + y}{x}$."
  },
  {
    ch: "calc",
    q: "For $x = t^{2} + 1$, $y = t^{3}$, the slope $\\dfrac{dy}{dx}$ is",
    o: ["$\\dfrac{3t}{2}$", "$\\dfrac{3t^{2}}{2t + 1}$", "$\\dfrac{2t}{3t^{2}}$", "$3t^{2}$"],
    a: 0,
    e: "$\\dfrac{dx}{dt} = 2t$ and $\\dfrac{dy}{dt} = 3t^{2}$, so $\\dfrac{dy}{dx} = \\dfrac{3t^{2}}{2t} = \\dfrac{3t}{2}$."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int x^{5}\\,dx = $",
    o: ["$\\dfrac{x^{6}}{6} + C$", "$5x^{4} + C$", "$\\dfrac{x^{5}}{5} + C$", "$x^{6} + C$"],
    a: 0,
    e: "Power rule for integration: raise the power by one and divide by the new power, $\\dfrac{x^{6}}{6} + C$."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int \\dfrac{dx}{x} = $",
    o: ["$\\ln|x| + C$", "$\\ln x + C$ only for $x > 0$", "$-\\dfrac{1}{x^{2}} + C$", "$\\dfrac{x^{0}}{0} + C$"],
    a: 0,
    e: "The power rule excludes $n = -1$, and this is that case. The answer is $\\ln|x| + C$; the absolute value keeps it valid for negative $x$ as well."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int_{0}^{1} 3x^{2}\\,dx = $",
    o: ["$1$", "$3$", "$\\dfrac{1}{3}$", "$0$"],
    a: 0,
    e: "An antiderivative is $x^{3}$, so the value is $1^{3} - 0^{3} = 1$."
  },
  {
    ch: "geo",
    q: "The distance between $(2, 3)$ and $(5, 7)$ is",
    fig: FIG.frame({ minx: 0, maxx: 7, miny: 1, maxy: 9, step: 1, items: [FIG.seg([2, 3], [5, 7], "#0f766e"), FIG.dot([2, 3], "#0b4f4a"), FIG.dot([5, 7], "#0b4f4a"), FIG.text([2, 3], "A(2, 3)", "#0b4f4a", 1, -0.8), FIG.text([5, 7], "B(5, 7)", "#0b4f4a", 0, -0.8), FIG.dashed([2, 3], [5, 3], "#c08a2e"), FIG.dashed([5, 3], [5, 7], "#c08a2e"), FIG.text([3.5, 3], "3", "#c08a2e", 0.5, 1.3), FIG.text([5, 5], "4", "#c08a2e", 0, 0)] }),
    figCap: "The two points with the run of 3 and the rise of 4, so the distance is 5.",
    o: ["$5$", "$7$", "$\\sqrt{7}$", "$4$"],
    a: 0,
    e: "$d = \\sqrt{(5 - 2)^{2} + (7 - 3)^{2}} = \\sqrt{9 + 16} = 5$."
  },
  {
    ch: "geo",
    q: "The midpoint of the segment joining $(1, 4)$ and $(5, -2)$ is",
    fig: FIG.frame({ minx: 0, maxx: 7, miny: -4, maxy: 6, step: 1, items: [FIG.seg([1, 4], [5, -2], "#0f766e"), FIG.dot([1, 4], "#0b4f4a"), FIG.dot([5, -2], "#0b4f4a"), FIG.dot([3, 1], "#c08a2e"), FIG.text([3, 1], "midpoint (3, 1)", "#c08a2e", 0, -0.8), FIG.text([1, 4], "(1, 4)", "#0b4f4a", 1, -0.8), FIG.text([5, -2], "(5, −2)", "#0b4f4a", 0, 1.4)] }),
    figCap: "The midpoint is the average of the coordinates, and it sits on the segment.",
    o: ["$(3, 1)$", "$(6, 2)$", "$(3, 2)$", "$(2, 3)$"],
    a: 0,
    e: "Average the coordinates: $\\left(\\dfrac{1 + 5}{2}, \\dfrac{4 - 2}{2}\\right) = (3, 1)$."
  },
  {
    ch: "geo",
    q: "The slope of the line $2x - 3y + 6 = 0$ is",
    fig: FIG.frame({ minx: -5, maxx: 4, miny: -2, maxy: 5, step: 1, items: [FIG.line({ m: 2/3, b: 2, minx: -5, maxx: 4 }), FIG.text([1.2, 3.4], "slope 2/3", "#c08a2e", 0, 0), FIG.text([-4.6, 2.4], "y-intercept 2", "#0b4f4a", 0, 0)] }),
    figCap: "Solving for y gives y = (2/3)x + 2, so the slope is 2/3 and the intercept is 2.",
    o: ["$\\dfrac{2}{3}$", "$-\\dfrac{2}{3}$", "$\\dfrac{3}{2}$", "$2$"],
    a: 0,
    e: "Solve for $y$: $y = \\dfrac{2}{3}x + 2$, so the slope is $\\dfrac{2}{3}$. In the general form the slope is $-\\dfrac{a}{b} = -\\dfrac{2}{-3} = \\dfrac{2}{3}$."
  },
  {
    ch: "geo",
    q: "A line perpendicular to $y = \\dfrac{1}{4}x + 2$ has slope",
    o: ["$-4$", "$4$", "$\\dfrac{1}{4}$", "$-\\dfrac{1}{4}$"],
    a: 0,
    e: "Perpendicular slopes multiply to $-1$, so the answer is the negative reciprocal of $\\dfrac{1}{4}$, which is $-4$."
  },
  {
    ch: "geo",
    q: "The equation of the line through $(2, -1)$ with slope $3$ is",
    fig: FIG.frame({ minx: 0, maxx: 4, miny: -3, maxy: 5, step: 1, items: [FIG.line({ m: 3, b: -7, minx: 0, maxx: 4, from: [2, -1], to: [3, 2] }), FIG.dot([2, -1], "#b0392f"), FIG.text([2, -1], "(2, −1)", "#b0392f", 1, 1.4)] }),
    figCap: "The line through (2, −1) with slope 3: the run of 1 lifts it by 3.",
    o: ["$y + 1 = 3(x - 2)$", "$y - 1 = 3(x + 2)$", "$y = 3x + 1$", "$y + 1 = 3(x + 2)$"],
    a: 0,
    e: "Point-slope form is $y - y_{1} = m(x - x_{1})$, and $y_{1} = -1$, so the left side is $y + 1$ and the right is $3(x - 2)$."
  },
  {
    ch: "geo",
    q: "The distance from the origin to the line $4x + 3y = 10$ is",
    o: ["$2$", "$10$", "$\\dfrac{10}{7}$", "$5$"],
    a: 0,
    e: "$d = \\dfrac{|4(0) + 3(0) - 10|}{\\sqrt{16 + 9}} = \\dfrac{10}{5} = 2$."
  },
  {
    ch: "geo",
    q: "The angle between the lines $y = x$ and $y = -x$ is",
    fig: FIG.frame({ minx: -3, maxx: 3, miny: -3, maxy: 3, step: 1, items: [FIG.pair({ minx: -3, maxx: 3, lines: [{ m: 1 }, { m: -1, c: "#c08a2e" }] }), FIG.text([2.2, 2.2], "y = x", "#0f766e", 0, 0), FIG.text([2.2, -2.2], "y = −x", "#c08a2e", 0, 0)] }),
    figCap: "The two lines meet at a right angle, which is what the slopes 1 and −1 multiply to.",
    o: ["$90^{\\circ}$", "$45^{\\circ}$", "$0^{\\circ}$", "$60^{\\circ}$"],
    a: 0,
    e: "The slopes are 1 and $-1$, and their product is $-1$, so the lines are perpendicular and the angle is $90^{\\circ}$."
  },
  {
    ch: "geo",
    q: "The circle $x^{2} + y^{2} - 8x + 6y = 0$ has",
    fig: FIG.frame({ minx: -2, maxx: 10, miny: -9, maxy: 3, step: 1, items: [FIG.circle({ cx: 4, cy: -3, r: 5, radiusTo: [7, 1], radiusLabel: "r = 5", centreLabel: "(4, −3)" })] }),
    figCap: "The circle with centre (4, −3) and radius 5, drawn from the coefficients of the equation.",
    o: ["centre $(4, -3)$ and radius $5$", "centre $(-4, 3)$ and radius $5$", "centre $(4, -3)$ and radius $25$", "centre $(8, -6)$ and radius $10$"],
    a: 0,
    e: "$2g = -8$ gives $g = -4$ and $2f = 6$ gives $f = 3$, so the centre is $(-g, -f) = (4, -3)$. The radius is $\\sqrt{16 + 9 - 0} = 5$."
  },
  {
    ch: "geo",
    q: "The tangent to $x^{2} + y^{2} = 13$ at the point $(2, 3)$ is",
    fig: FIG.frame({ minx: -4, maxx: 6, miny: -4, maxy: 6, step: 1, items: [FIG.circle({ cx: 0, cy: 0, r: 3.606, centre: false }), FIG.line({ m: -2/3, b: 13/3, minx: -4, maxx: 6 }), FIG.dashed([0, 0], [2, 3], "#c08a2e"), FIG.dot([2, 3], "#c08a2e"), FIG.text([2, 3], "(2, 3)", "#c08a2e", 0, -0.8), FIG.text([3.6, 4.6], "2x + 3y = 13", "#0f766e", 0, 0)] }),
    figCap: "The tangent at (2, 3): the radius to that point is perpendicular to the line 2x + 3y = 13.",
    o: ["$2x + 3y = 13$", "$3x + 2y = 13$", "$2x - 3y = 13$", "$x + y = 5$"],
    a: 0,
    e: "The $T = 0$ rule gives $xx_{1} + yy_{1} = 13$, so $2x + 3y = 13$. Check the point: $4 + 9 = 13$."
  },
  {
    ch: "geo",
    q: "The length of the tangent from $(5, 0)$ to the circle $x^{2} + y^{2} = 9$ is",
    o: ["$4$", "$5$", "$\\sqrt{34}$", "$3$"],
    a: 0,
    e: "$L = \\sqrt{x_{1}^{2} + y_{1}^{2} - r^{2}} = \\sqrt{25 + 0 - 9} = \\sqrt{16} = 4$."
  },
  {
    ch: "geo",
    q: "The two lines represented by $x^{2} - 7xy + 12y^{2} = 0$ have slopes",
    o: ["$\\dfrac{1}{3}$ and $\\dfrac{1}{4}$", "$3$ and $4$", "$-\\dfrac{1}{3}$ and $-\\dfrac{1}{4}$", "$\\dfrac{1}{3}$ and $-\\dfrac{1}{4}$"],
    a: 0,
    e: "Factor: $(x - 3y)(x - 4y) = 0$, so the lines are $x = 3y$ and $x = 4y$, that is $y = \\dfrac{x}{3}$ and $y = \\dfrac{x}{4}$. Their slopes are $\\dfrac{1}{3}$ and $\\dfrac{1}{4}$."
  },
  {
    ch: "geo",
    q: "The pair of lines $ax^{2} + 2hxy + by^{2} = 0$ is perpendicular when",
    o: ["$a + b = 0$", "$a = b$", "$h = 0$", "$h^{2} = ab$"],
    a: 0,
    e: "The product of the two slopes is $\\dfrac{a}{b}$, and perpendicular needs that product to be $-1$. So $\\dfrac{a}{b} = -1$, which is $a + b = 0$."
  },
  {
    ch: "geo",
    q: "The focus of the parabola $y^{2} = 16x$ is",
    fig: FIG.frame({ minx: -6, maxx: 12, miny: -9, maxy: 9, step: 2, items: [FIG.parabola({ a: 4, tMax: 1.6 }), FIG.dot([4, 0], "#c08a2e"), FIG.text([4, 0], "focus (4, 0)", "#c08a2e", 0, -0.9), FIG.dashed([-4, -8], [-4, 8], "#b0392f", "x = −4", [-4, 7])] }),
    figCap: "The parabola y² = 16x with a = 4: focus (4, 0) and directrix x = −4.",
    o: ["$(4, 0)$", "$(16, 0)$", "$(0, 4)$", "$(8, 0)$"],
    a: 0,
    e: "Compare with $y^{2} = 4ax$: $4a = 16$, so $a = 4$, and the parabola opens to the right. The focus is $(a, 0) = (4, 0)$ and the directrix is $x = -4$."
  },
  {
    ch: "geo",
    q: "The directrix of the parabola $x^{2} = -12y$ is",
    o: ["$y = 3$", "$y = -3$", "$x = 3$", "$y = 12$"],
    a: 0,
    e: "This is $x^{2} = -4ay$ with $4a = 12$, so $a = 3$ and the parabola opens downwards. The focus is $(0, -3)$ and the directrix is $y = a = 3$."
  },
  {
    ch: "geo",
    q: "The vertex of the parabola $(y - 1)^{2} = 12(x + 2)$ is",
    o: ["$(-2, 1)$", "$(2, -1)$", "$(1, -2)$", "$(-1, 2)$"],
    a: 0,
    e: "The shifted form is $(y - k)^{2} = 4a(x - h)$ with vertex $(h, k)$. Matching gives $h = -2$ and $k = 1$."
  },
  {
    ch: "geo",
    q: "For the ellipse $\\dfrac{x^{2}}{49} + \\dfrac{y^{2}}{25} = 1$, the foci are",
    fig: FIG.frame({ minx: -9, maxx: 9, miny: -7, maxy: 7, step: 2, items: [FIG.ellipse({ cx: 0, cy: 0, a: 7, b: 5, dots: [{ p: [-4.899, 0], c: "#c08a2e", t: "focus" }, { p: [4.899, 0], c: "#c08a2e" }, { p: [-7, 0], c: "#0b4f4a" }, { p: [7, 0], c: "#0b4f4a" }] }), FIG.text([0, 6.2], "a = 7, b = 5, c = 2√6", "#22302d", 0, 0)] }),
    figCap: "The ellipse x²/49 + y²/25 = 1: vertices at ±7 and foci at ±2√6 on the horizontal major axis.",
    o: ["$(\\pm 2\\sqrt{6}, 0)$", "$(\\pm 24, 0)$", "$(\\pm 7, 0)$", "$(0, \\pm 2\\sqrt{6})$"],
    a: 0,
    e: "$c^{2} = a^{2} - b^{2} = 49 - 25 = 24$, so $c = 2\\sqrt{6}$. The larger denominator is under $x^{2}$, so the foci are $(\\pm 2\\sqrt{6}, 0)$."
  },
  {
    ch: "geo",
    q: "The eccentricity of the ellipse $\\dfrac{x^{2}}{49} + \\dfrac{y^{2}}{25} = 1$ is",
    o: ["$\\dfrac{2\\sqrt{6}}{7}$", "$\\dfrac{2\\sqrt{6}}{5}$", "$\\dfrac{5}{7}$", "$\\dfrac{7}{5}$"],
    a: 0,
    e: "$e = \\dfrac{c}{a} = \\dfrac{2\\sqrt{6}}{7}$. Since $c < a$, the eccentricity is less than 1, as it must be for an ellipse."
  },
  {
    ch: "geo",
    q: "The ellipse $\\dfrac{x^{2}}{9} + \\dfrac{y^{2}}{16} = 1$ has its foci at",
    fig: FIG.frame({ minx: -6, maxx: 6, miny: -7, maxy: 7, step: 1, items: [FIG.ellipse({ cx: 0, cy: 0, a: 3, b: 4, dots: [{ p: [0, -2.646], c: "#c08a2e", t: "focus" }, { p: [0, 2.646], c: "#c08a2e" }, { p: [0, -4], c: "#0b4f4a" }, { p: [0, 4], c: "#0b4f4a" }] }), FIG.text([0, 6.4], "major axis vertical, c = √7", "#22302d", 0, 0)] }),
    figCap: "The larger denominator is under y², so the major axis is vertical and the foci are at (0, ±√7).",
    o: ["$(0, \\pm \\sqrt{7})$", "$(\\pm \\sqrt{7}, 0)$", "$(0, \\pm 4)$", "$(\\pm 3, 0)$"],
    a: 0,
    e: "The larger denominator 16 is under $y^{2}$, so the major axis is vertical and the foci lie on the $y$-axis. $c^{2} = 16 - 9 = 7$, so the foci are $(0, \\pm\\sqrt{7})$."
  },
  {
    ch: "geo",
    q: "The length of the latus rectum of $y^{2} = 8x$ is",
    o: ["$8$", "$4$", "$2$", "$16$"],
    a: 0,
    e: "For $y^{2} = 4ax$ the latus rectum is $4a$, and here $4a = 8$. The number 4 is $a$, the focal distance, which is a different quantity."
  },
  {
    ch: "geo",
    q: "Which point lies on the circle $x^{2} + y^{2} = 25$?",
    o: ["$(3, 4)$", "$(4, 4)$", "$(5, 5)$", "$(0, 4)$"],
    a: 0,
    e: "Substitute: $3^{2} + 4^{2} = 9 + 16 = 25$. The others give 32, 50 and 16, none of which is 25."
  }
];
