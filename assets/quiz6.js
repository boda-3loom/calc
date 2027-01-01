window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch6 = [
  {
    q: "The distance between $A(1, 2)$ and $B(4, 6)$ is",
    o: ["$5$", "$7$", "$\\sqrt{7}$", "$25$"],
    a: 0,
    e: "$d = \\sqrt{(4 - 1)^{2} + (6 - 2)^{2}} = \\sqrt{9 + 16} = \\sqrt{25} = 5$."
  },
  {
    q: "The midpoint of the segment joining $(2, -3)$ and $(6, 5)$ is",
    o: ["$(4, 1)$", "$(8, 2)$", "$(4, 2)$", "$(2, 4)$"],
    a: 0,
    e: "The midpoint is the average of the coordinates: $\\left(\\dfrac{2 + 6}{2}, \\dfrac{-3 + 5}{2}\\right) = (4, 1)$."
  },
  {
    q: "The slope of the line through $(1, 2)$ and $(3, 8)$ is",
    o: ["$3$", "$\\dfrac{1}{3}$", "$-3$", "$6$"],
    a: 0,
    e: "$m = \\dfrac{y_{2} - y_{1}}{x_{2} - x_{1}} = \\dfrac{8 - 2}{3 - 1} = \\dfrac{6}{2} = 3$."
  },
  {
    q: "The point that divides the segment from $(1, 1)$ to $(4, 7)$ internally in the ratio $1 : 2$ is",
    o: ["$(2, 3)$", "$(3, 5)$", "$(2.5, 4)$", "$(1.5, 2)$"],
    a: 0,
    e: "$x = \\dfrac{1(4) + 2(1)}{3} = 2$ and $y = \\dfrac{1(7) + 2(1)}{3} = 3$. The point $(2, 3)$ is twice as close to $A$ as to $B$, which is what a ratio of 1 to 2 means."
  },
  {
    q: "A line perpendicular to a line of slope $\\dfrac{2}{3}$ has slope",
    o: ["$-\\dfrac{3}{2}$", "$\\dfrac{3}{2}$", "$\\dfrac{2}{3}$", "$-\\dfrac{2}{3}$"],
    a: 0,
    e: "Perpendicular means $m_{1}m_{2} = -1$, so the second slope is the negative reciprocal: $-\\dfrac{3}{2}$."
  },
  {
    q: "The equation of the line through $(2, 3)$ with slope $4$ is",
    o: ["$y - 3 = 4(x - 2)$", "$y + 3 = 4(x + 2)$", "$y = 4x + 3$", "$y - 2 = 4(x - 3)$"],
    a: 0,
    e: "Point-slope form: $y - y_{1} = m(x - x_{1})$ with $(x_{1}, y_{1}) = (2, 3)$ and $m = 4$. Simplified that is $y = 4x - 5$, which passes through $(2, 3)$."
  },
  {
    q: "The distance from the point $(1, 2)$ to the line $3x + 4y - 10 = 0$ is",
    o: ["$\\dfrac{1}{5}$", "$1$", "$\\dfrac{1}{25}$", "$5$"],
    a: 0,
    e: "$d = \\dfrac{|3(1) + 4(2) - 10|}{\\sqrt{3^{2} + 4^{2}}} = \\dfrac{|1|}{5} = \\dfrac{1}{5}$."
  },
  {
    q: "The line through $(0, -1)$ parallel to $y = 2x + 5$ is",
    o: ["$y = 2x - 1$", "$y = -\\dfrac{1}{2}x - 1$", "$y = 2x + 5$", "$y = -2x - 1$"],
    a: 0,
    e: "Parallel means the same slope, so $m = 2$. Through $(0, -1)$ the intercept is $-1$: $y = 2x - 1$."
  },
  {
    q: "The angle between the two lines of slopes $1$ and $-1$ is",
    o: ["$90^{\\circ}$", "$45^{\\circ}$", "$0^{\\circ}$", "$135^{\\circ}$"],
    a: 0,
    e: "The product of the slopes is $1 \\times (-1) = -1$, so the lines are perpendicular and the angle between them is $90^{\\circ}$. The formula gives $\\tan\\theta = \\left|\\dfrac{-1 - 1}{1 + (1)(-1)}\\right|$, whose denominator is zero, which is the perpendicular case."
  },
  {
    q: "The three points $(1, 2)$, $(3, 6)$ and $(5, 10)$ are",
    o: ["collinear", "the vertices of a right triangle", "the vertices of an equilateral triangle", "none of these"],
    a: 0,
    e: "The slope from the first to the second is $\\dfrac{6 - 2}{3 - 1} = 2$, and from the second to the third $\\dfrac{10 - 6}{5 - 3} = 2$. The slopes are equal, so the three points lie on one line."
  }
];
