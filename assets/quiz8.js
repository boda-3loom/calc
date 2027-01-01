window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch8 = [
  {
    q: "The centre of the circle $x^{2} + y^{2} - 6x + 4y - 12 = 0$ is",
    fig: FIG.frame({ minx: -3, maxx: 9, miny: -8, maxy: 3, step: 1, items: [FIG.circle({ cx: 3, cy: -2, r: 5, radiusTo: [8, -2], radiusLabel: "r = 5", centreLabel: "(3, −2)" })] }),
    figCap: "Completing the square gives centre (3, −2) and radius 5.",
    o: ["$(3, -2)$", "$(-3, 2)$", "$(6, -4)$", "$(3, 2)$"],
    a: 0,
    e: "In the general form the centre is $(-g, -f)$, and here $2g = -6$ so $g = -3$, and $2f = 4$ so $f = 2$. Hence the centre is $(3, -2)$."
  },
  {
    q: "The radius of that same circle is",
    fig: FIG.frame({ minx: -3, maxx: 9, miny: -8, maxy: 3, step: 1, items: [FIG.circle({ cx: 3, cy: -2, r: 5, radiusTo: [6.5, -2], radiusLabel: "r = 5", centreLabel: "(3, −2)" })] }),
    figCap: "The same circle: the radius comes from √(g² + f² − c) = √(9 + 4 + 12) = 5.",
    o: ["$5$", "$\\sqrt{12}$", "$25$", "$\\sqrt{13}$"],
    a: 0,
    e: "$r = \\sqrt{g^{2} + f^{2} - c} = \\sqrt{9 + 4 + 12} = \\sqrt{25} = 5$."
  },
  {
    q: "The tangent to $x^{2} + y^{2} = 25$ at $(3, 4)$ is",
    fig: FIG.frame({ minx: -7, maxx: 7, miny: -7, maxy: 7, step: 2, items: [FIG.circle({ cx: 0, cy: 0, r: 5, centre: false }), FIG.line({ m: -0.75, b: 6.25, minx: -7, maxx: 7 }), FIG.dashed([0, 0], [3, 4], "#c08a2e"), FIG.dot([3, 4], "#c08a2e"), FIG.text([3, 4], "(3, 4)", "#c08a2e", 0, -0.9), FIG.text([-6.4, 5.6], "3x + 4y = 25", "#0f766e", 0, 0)] }),
    figCap: "The radius to (3, 4) is perpendicular to the tangent, which is why the tangent is 3x + 4y = 25.",
    o: ["$3x + 4y = 25$", "$4x + 3y = 25$", "$3x - 4y = 25$", "$x + y = 7$"],
    a: 0,
    e: "By the $T = 0$ rule, $xx_{1} + yy_{1} = 25$ becomes $3x + 4y = 25$. Check the slope: the radius has slope $\\dfrac{4}{3}$, so the tangent has slope $-\\dfrac{3}{4}$, which is what $3x + 4y = 25$ gives."
  },
  {
    q: "A line is tangent to a circle when",
    o: ["the distance from the centre to the line equals the radius", "the distance from the centre to the line is zero", "the line passes through the centre", "the line cuts the circle in two points"],
    a: 0,
    e: "Tangency means one point of contact, which happens exactly when the perpendicular distance from the centre equals the radius. A line through the centre cuts the circle twice, and distance zero is that case."
  },
  {
    q: "Which is true of the line $3x + 4y = 25$ and the circle $x^{2} + y^{2} = 25$?",
    o: ["the line is a tangent", "the line cuts the circle in two points", "the line misses the circle", "the line passes through the centre"],
    a: 0,
    e: "The distance from the centre $(0,0)$ to the line is $\\dfrac{25}{\\sqrt{9 + 16}} = 5$, which equals the radius. So the line touches the circle, at the point $(3, 4)$."
  },
  {
    q: "The equation $x^{2} + y^{2} + 2x + 2y + 5 = 0$ represents",
    o: ["a circle of radius 1", "a single point", "no real circle", "a circle of radius $\\sqrt{5}$"],
    a: 2,
    e: "$g^{2} + f^{2} - c = 1 + 1 - 5 = -3$, which is negative, so the radius is not real and there is no graph. A zero would give a single point."
  },
  {
    q: "Two circles are orthogonal when",
    o: ["$2g_{1}g_{2} + 2f_{1}f_{2} = c_{1} + c_{2}$", "$g_{1} = g_{2}$ and $f_{1} = f_{2}$", "$r_{1} = r_{2}$", "their centres coincide"],
    a: 0,
    e: "Orthogonal means the tangents at a common point are perpendicular, which is equivalent to the radius of each circle passing through the centre of the other. In coefficients that condition is $2g_{1}g_{2} + 2f_{1}f_{2} = c_{1} + c_{2}$."
  },
  {
    q: "The length of the tangent from $(4, 5)$ to the circle $x^{2} + y^{2} = 16$ is",
    fig: FIG.frame({ minx: -5, maxx: 7, miny: -5, maxy: 7, step: 1, items: [FIG.circle({ cx: 0, cy: 0, r: 4, centre: false }), FIG.dot([4, 5], "#b0392f"), FIG.text([4, 5], "(4, 5)", "#b0392f", 0, -0.9), FIG.dashed([4, 5], [2.9, 2.75], "#0f766e", "5", [3.7, 4.2])] }),
    figCap: "The tangent length is √(4² + 5² − 4²) = 5, drawn from (4, 5) to the point where it touches.",
    o: ["$5$", "$3$", "$\\sqrt{41}$", "$4$"],
    a: 0,
    e: "$L = \\sqrt{x_{1}^{2} + y_{1}^{2} - r^{2}} = \\sqrt{16 + 25 - 16} = \\sqrt{25} = 5$. The point is outside because $16 + 25 > 16$."
  },
  {
    q: "The circle $x^{2} + y^{2} - 4x = 0$ passes through",
    fig: FIG.frame({ minx: -1, maxx: 5, miny: -3, maxy: 3, step: 1, items: [FIG.circle({ cx: 2, cy: 0, r: 2, radiusTo: [2, 2], radiusLabel: "r = 2", centreLabel: "(2, 0)" })] }),
    figCap: "The circle with centre (2, 0) and radius 2 passes through the origin.",
    o: ["the origin", "$(4, 4)$", "$(0, 4)$", "$(2, 2)$"],
    a: 0,
    e: "Substituting $(0, 0)$ gives $0 + 0 - 0 = 0$, so the origin is on the circle. The centre is $(2, 0)$ and the radius 2, so the circle touches the $y$-axis at the origin."
  },
  {
    q: "The common chord of two circles is found by",
    o: ["adding their equations", "subtracting their equations", "multiplying their equations", "taking the ratio of their radii"],
    a: 1,
    e: "Subtracting removes the $x^{2}$ and $y^{2}$ terms and leaves a linear equation, which is the common chord. Adding would keep the squared terms and give a different curve."
  }
];
