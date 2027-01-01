(window.EXAM = window.EXAM || []).push(
  {
    ch: "geo",
    q: "The slope of the line through $(1, 2)$ and $(4, 8)$ is",
    o: ["$2$", "$6$", "$\\dfrac{1}{2}$", "$3$"],
    a: 0,
    e: "$m = \\dfrac{8 - 2}{4 - 1} = \\dfrac{6}{3} = 2$."
  },
  {
    ch: "geo",
    q: "The equation of the horizontal line through $(3, 5)$ is",
    o: ["$y = 5$", "$x = 3$", "$y = 3$", "$x = 5$"],
    a: 0,
    e: "A horizontal line has slope 0, so its equation is $y = $ the $y$-coordinate of every point on it. Through $(3, 5)$ that is $y = 5$. The line $x = 3$ would be vertical."
  },
  {
    ch: "geo",
    q: "The line $2x + 3y = 6$ in slope-intercept form is",
    o: ["$y = -\\dfrac{2}{3}x + 2$", "$y = \\dfrac{2}{3}x + 2$", "$y = -\\dfrac{3}{2}x + 3$", "$y = -2x + 6$"],
    a: 0,
    e: "Solve for $y$: $3y = -2x + 6$, so $y = -\\dfrac{2}{3}x + 2$. The slope is $-\\dfrac{2}{3}$ and the $y$-intercept is 2."
  },
  {
    ch: "geo",
    q: "The lines $2x - 3y = 4$ and $4x - 6y = 8$ are",
    o: ["coincident", "parallel and distinct", "perpendicular", "intersecting at one point"],
    a: 0,
    e: "The second equation is exactly twice the first, so the two describe the same line: they are coincident, not merely parallel. Dividing the second by 2 gives back $2x - 3y = 4$."
  },
  {
    ch: "geo",
    q: "The value of $k$ for which $3x + ky = 5$ is perpendicular to $2x - 4y = 7$ is",
    o: ["$k = \\dfrac{3}{2}$", "$k = -\\dfrac{3}{2}$", "$k = 6$", "$k = \\dfrac{2}{3}$"],
    a: 0,
    e: "The slopes are $-\\dfrac{3}{k}$ and $\\dfrac{2}{4} = \\dfrac{1}{2}$. Perpendicular means their product is $-1$: $-\\dfrac{3}{2k} = -1$, so $k = \\dfrac{3}{2}$."
  },
  {
    ch: "geo",
    q: "The perpendicular bisector of the segment joining $(1, 2)$ and $(5, 4)$ is",
    o: ["$2x + y = 9$", "$2x - y = 3$", "$x + 2y = 9$", "$2x + y = 3$"],
    a: 0,
    e: "The midpoint is $(3, 3)$ and the slope of the segment is $\\dfrac{4 - 2}{5 - 1} = \\dfrac{1}{2}$, so the perpendicular slope is $-2$. Then $y - 3 = -2(x - 3)$, which is $2x + y = 9$."
  },
  {
    ch: "geo",
    q: "The distance between the parallel lines $3x + 4y - 5 = 0$ and $3x + 4y + 15 = 0$ is",
    o: ["$4$", "$10$", "$\\dfrac{10}{7}$", "$2$"],
    a: 0,
    e: "$d = \\dfrac{|15 - (-5)|}{\\sqrt{9 + 16}} = \\dfrac{20}{5} = 4$."
  },
  {
    ch: "geo",
    q: "The area of the triangle formed by the line $x + y = 6$ and the two coordinate axes is",
    o: ["$18$", "$36$", "$12$", "$6$"],
    a: 0,
    e: "The intercepts are $x = 6$ and $y = 6$, so the triangle is right-angled with legs 6 and 6. Its area is $\\dfrac{1}{2} \\cdot 6 \\cdot 6 = 18$."
  },
  {
    ch: "geo",
    q: "The slopes of the two lines $6x^{2} - 5xy + y^{2} = 0$ are",
    fig: FIG.frame({ minx: -3, maxx: 3, miny: -6, maxy: 6, step: 1, items: [FIG.pair({ minx: -3, maxx: 3, lines: [{ m: 3 }, { m: 2, c: "#c08a2e" }] }), FIG.text([1.3, 4.4], "y = 3x", "#0f766e", 0, 0), FIG.text([1.9, 3.4], "y = 2x", "#c08a2e", 0, 0)] }),
    figCap: "The pair 6x² − 5xy + y² = 0 separates into the two lines y = 3x and y = 2x.",
    o: ["$3$ and $2$", "$\\dfrac{1}{3}$ and $\\dfrac{1}{2}$", "$-3$ and $-2$", "$3$ and $-2$"],
    a: 0,
    e: "Factor: $(3x - y)(2x - y) = 0$, so the lines are $y = 3x$ and $y = 2x$. The slopes are 3 and 2. Check with the coefficients: their sum should be $-\\dfrac{2h}{b} = \\dfrac{5}{1} = 5$, and $3 + 2 = 5$."
  },
  {
    ch: "geo",
    q: "The acute angle between the lines $x^{2} - 7xy + 12y^{2} = 0$ has $\\tan\\theta$ equal to",
    fig: FIG.frame({ minx: -4, maxx: 4, miny: -4, maxy: 4, step: 1, items: [FIG.pair({ minx: -4, maxx: 4, lines: [{ m: 0.333, c: "#0f766e" }, { m: 0.25, c: "#c08a2e" }] }), FIG.text([2.6, 1.3], "slope 1/3", "#0f766e", 0, 0), FIG.text([2.9, 0.5], "slope 1/4", "#c08a2e", 0, 0)] }),
    figCap: "The two lines are close together, which is why the angle is small: tan θ = 1/13.",
    o: ["$\\dfrac{1}{13}$", "$\\dfrac{1}{7}$", "$\\dfrac{5}{13}$", "$\\dfrac{7}{13}$"],
    a: 0,
    e: "Here $a = 1$, $b = 12$ and $2h = -7$, so $h = -\\dfrac{7}{2}$. Then $\\tan\\theta = \\dfrac{2\\sqrt{h^{2} - ab}}{|a + b|} = \\dfrac{2\\sqrt{\\frac{49}{4} - 12}}{13} = \\dfrac{2 \\cdot \\frac{1}{2}}{13} = \\dfrac{1}{13}$."
  },
  {
    ch: "geo",
    q: "For which value of $k$ do the two lines of $x^{2} + kxy + 9y^{2} = 0$ coincide?",
    o: ["$k = \\pm 6$", "$k = 6$ only", "$k = \\pm 3$", "$k = 9$"],
    a: 0,
    e: "Coincident lines need $h^{2} = ab$. Here $2h = k$ so $h = \\dfrac{k}{2}$, and $a = 1$, $b = 9$. Then $\\dfrac{k^{2}}{4} = 9$, so $k^{2} = 36$ and $k = \\pm 6$."
  },
  {
    ch: "geo",
    q: "For the pair $2x^{2} - 7xy + 3y^{2} = 0$, the sum and the product of the slopes are",
    o: ["$\\dfrac{7}{3}$ and $\\dfrac{2}{3}$", "$-\\dfrac{7}{3}$ and $\\dfrac{2}{3}$", "$\\dfrac{7}{2}$ and $\\dfrac{3}{2}$", "$\\dfrac{7}{3}$ and $-\\dfrac{2}{3}$"],
    a: 0,
    e: "With $a = 2$, $2h = -7$ and $b = 3$: the sum is $-\\dfrac{2h}{b} = \\dfrac{7}{3}$ and the product is $\\dfrac{a}{b} = \\dfrac{2}{3}$."
  },
  {
    ch: "geo",
    q: "The pair of bisectors of the lines $x^{2} - 4xy + y^{2} = 0$ is",
    o: ["$x^{2} - y^{2} = 0$", "$xy = 0$", "$x^{2} + y^{2} = 0$", "$x^{2} - 4xy = 0$"],
    a: 0,
    e: "The bisectors of $ax^{2} + 2hxy + by^{2} = 0$ satisfy $h\\left(x^{2} - y^{2}\\right) = (a - b)xy$. Here $h = -2$ and $a = b = 1$, so the right side vanishes and $-2\\left(x^{2} - y^{2}\\right) = 0$, that is $x^{2} = y^{2}$."
  },
  {
    ch: "geo",
    q: "The power of the point $(1, 2)$ with respect to the circle $x^{2} + y^{2} - 4x + 6y - 12 = 0$ is",
    o: ["$1$", "$-1$", "$0$", "$5$"],
    a: 0,
    e: "Substitute the point into the left side: $1 + 4 - 4 + 12 - 12 = 1$. A positive power means the point is outside the circle, and the square root of the power is the tangent length."
  },
  {
    ch: "geo",
    q: "The tangent to the circle $x^{2} + y^{2} = 25$ at the point $(-3, 4)$ is",
    o: ["$-3x + 4y = 25$", "$3x - 4y = 25$", "$-3x - 4y = 25$", "$4x - 3y = 25$"],
    a: 0,
    e: "The $T = 0$ rule gives $xx_{1} + yy_{1} = 25$, so $-3x + 4y = 25$. Check the point: $9 + 16 = 25$."
  },
  {
    ch: "geo",
    q: "The values of $k$ for which the line $4x + 3y + k = 0$ touches the circle $x^{2} + y^{2} - 6x + 4y - 12 = 0$ are",
    o: ["$19$ and $-31$", "$19$ and $31$", "$-19$ and $31$", "$5$ and $-5$"],
    a: 0,
    e: "The centre is $(3, -2)$ and the radius is $\\sqrt{9 + 4 + 12} = 5$. Tangency needs the distance to the line to equal 5: $\\dfrac{|12 - 6 + k|}{5} = 5$, so $|k + 6| = 25$ and $k = 19$ or $k = -31$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 0} x^{4}\\cos\\dfrac{1}{x^{2}}$.",
    o: ["$0$", "$1$", "$\\infty$", "It does not exist"],
    a: 0,
    e: "The cosine always lies between $-1$ and $1$, so the expression lies between $-x^{4}$ and $x^{4}$. Both ends go to 0, so by the sandwich theorem the limit is 0."
  },
  {
    ch: "calc",
    q: "The asymptotes of $f(x) = \\dfrac{2x}{x - 1}$ are",
    o: ["$x = 1$ and $y = 2$", "$x = 2$ and $y = 1$", "$x = 1$ and $y = 0$", "$x = 0$ and $y = 2$"],
    a: 0,
    e: "The denominator vanishes at $x = 1$, which gives the vertical asymptote. For large $x$ the fraction tends to the ratio of the leading coefficients, 2, which gives the horizontal asymptote $y = 2$."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int_{-\\pi/2}^{\\pi/2} x^{3}\\cos x\\,dx = $",
    o: ["$0$", "$1$", "$2\\pi$", "$\\dfrac{\\pi^{3}}{4}$"],
    a: 0,
    e: "$x^{3}\\cos x$ is an odd function, because $(-x)^{3}\\cos(-x) = -x^{3}\\cos x$. The integral of an odd function over a symmetric interval is always 0."
  },
  {
    ch: "calc",
    q: "$\\dfrac{d}{dx}\\displaystyle\\int_{1}^{x^{4}} \\sec t\\,dt = $",
    o: ["$4x^{3}\\sec\\left(x^{4}\\right)$", "$\\sec\\left(x^{4}\\right)$", "$4x^{3}\\sec t$", "$\\sec(4x^{3})$"],
    a: 0,
    e: "By the fundamental theorem with the chain rule: the derivative is the integrand at the upper limit, times the derivative of that limit. So $\\sec\\left(x^{4}\\right) \\cdot 4x^{3}$."
  },
  {
    ch: "calc",
    q: "The derivative of $y = \\sin^{-1}(2x)$ is",
    o: ["$\\dfrac{2}{\\sqrt{1 - 4x^{2}}}$", "$\\dfrac{1}{\\sqrt{1 - 4x^{2}}}$", "$\\dfrac{2}{\\sqrt{1 - 2x^{2}}}$", "$\\dfrac{1}{2\\sqrt{1 - 4x^{2}}}$"],
    a: 0,
    e: "$\\dfrac{d}{dx}\\sin^{-1}u = \\dfrac{u'}{\\sqrt{1 - u^{2}}}$. With $u = 2x$ and $u' = 2$ this is $\\dfrac{2}{\\sqrt{1 - 4x^{2}}}$."
  },
  {
    ch: "calc",
    q: "If $y = \\ln(\\cosh x + \\sinh x)$, then $y' = $",
    o: ["$1$", "$\\tanh x$", "$\\cosh x$", "$\\dfrac{1}{\\cosh x + \\sinh x}$"],
    a: 0,
    e: "Since $\\cosh x + \\sinh x = e^{x}$, the function is $\\ln e^{x} = x$, whose derivative is 1. Differentiating directly gives $\\dfrac{\\sinh x + \\cosh x}{\\cosh x + \\sinh x} = 1$ as well."
  },
  {
    ch: "calc",
    q: "Which identity holds for the hyperbolic functions?",
    o: ["$\\cosh^{2}x - \\sinh^{2}x = 1$", "$\\cosh^{2}x + \\sinh^{2}x = 1$", "$\\sinh^{2}x - \\cosh^{2}x = 1$", "$\\tanh^{2}x + \\operatorname{sech}^{2}x = 1$"],
    a: 0,
    e: "With $\\cosh x = \\dfrac{e^{x} + e^{-x}}{2}$ and $\\sinh x = \\dfrac{e^{x} - e^{-x}}{2}$, the squares differ by $\\dfrac{4}{4} = 1$. The last option is false: $\\cosh^{2}x - \\sinh^{2}x = 1$ rearranges to $1 - \\tanh^{2}x = \\operatorname{sech}^{2}x$."
  },
  {
    ch: "calc",
    q: "If $y = e^{\\sin^{-1}x}$, then $(1 - x^{2})y'' - xy' - y = $",
    o: ["$0$", "$1$", "$y$", "$-y$"],
    a: 0,
    e: "Differentiate: $y' = \\dfrac{y}{\\sqrt{1 - x^{2}}}$, so $y'\\sqrt{1 - x^{2}} = y$. Differentiate that again: $y''\\sqrt{1 - x^{2}} - \\dfrac{xy'}{\\sqrt{1 - x^{2}}} = y'$, and multiplying by $\\sqrt{1 - x^{2}}$ gives $y''(1 - x^{2}) - xy' = y'\\sqrt{1 - x^{2}} = y$. Rearranged: $(1 - x^{2})y'' - xy' - y = 0$."
  }
);
