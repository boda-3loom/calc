window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch10 = [
  {
    q: "The foci of the ellipse $\\dfrac{x^{2}}{25} + \\dfrac{y^{2}}{9} = 1$ are",
    fig: FIG.frame({ minx: -7, maxx: 7, miny: -5, maxy: 5, step: 1, items: [FIG.ellipse({ cx: 0, cy: 0, a: 5, b: 3, dots: [{ p: [-4, 0], c: "#c08a2e", t: "focus" }, { p: [4, 0], c: "#c08a2e" }, { p: [-5, 0], c: "#0b4f4a" }, { p: [5, 0], c: "#0b4f4a" }] }), FIG.text([0, 4.2], "a = 5, b = 3, c = 4", "#22302d", 0, 0)] }),
    figCap: "The major axis is horizontal with a = 5 and b = 3, so c = 4 and the foci are (±4, 0).",
    o: ["$(\\pm 4, 0)$", "$(\\pm 5, 0)$", "$(0, \\pm 4)$", "$(\\pm 3, 0)$"],
    a: 0,
    e: "Here $a^{2} = 25$ and $b^{2} = 9$, so $c^{2} = a^{2} - b^{2} = 16$ and $c = 4$. The larger denominator is under $x^{2}$, so the major axis is horizontal and the foci are $(\\pm 4, 0)$."
  },
  {
    q: "The eccentricity of that ellipse is",
    o: ["$\\dfrac{4}{5}$", "$\\dfrac{5}{4}$", "$\\dfrac{3}{5}$", "$\\dfrac{5}{3}$"],
    a: 0,
    e: "$e = \\dfrac{c}{a} = \\dfrac{4}{5}$. Eccentricity of an ellipse is always less than 1, which rules out the two answers bigger than 1."
  },
  {
    q: "The length of the major axis of $\\dfrac{x^{2}}{25} + \\dfrac{y^{2}}{9} = 1$ is",
    o: ["$10$", "$5$", "$6$", "$8$"],
    a: 0,
    e: "The major axis is $2a$, and $a = 5$, so its length is 10. The 5 alone is the semi-major axis, and 6 would be the minor axis $2b$."
  },
  {
    q: "The length of the latus rectum of $\\dfrac{x^{2}}{25} + \\dfrac{y^{2}}{9} = 1$ is",
    o: ["$\\dfrac{18}{5}$", "$\\dfrac{9}{5}$", "$\\dfrac{25}{9}$", "$\\dfrac{10}{3}$"],
    a: 0,
    e: "For an ellipse the latus rectum is $\\dfrac{2b^{2}}{a} = \\dfrac{2 \\cdot 9}{5} = \\dfrac{18}{5}$."
  },
  {
    q: "For the ellipse $\\dfrac{x^{2}}{16} + \\dfrac{y^{2}}{25} = 1$, the foci are",
    fig: FIG.frame({ minx: -6, maxx: 6, miny: -6, maxy: 6, step: 1, items: [FIG.ellipse({ cx: 0, cy: 0, a: 4, b: 5, dots: [{ p: [0, -3], c: "#c08a2e", t: "focus" }, { p: [0, 3], c: "#c08a2e" }, { p: [0, -5], c: "#0b4f4a" }, { p: [0, 5], c: "#0b4f4a" }] }), FIG.text([0, 5.6], "the major axis is vertical", "#22302d", 0, 0)] }),
    figCap: "The larger denominator is under y², so the foci lie on the y-axis at (0, ±3).",
    o: ["$(0, \\pm 3)$", "$(\\pm 3, 0)$", "$(0, \\pm 5)$", "$(\\pm 4, 0)$"],
    a: 0,
    e: "The larger denominator, 25, is under $y^{2}$, so the major axis is vertical and the foci lie on the $y$-axis. $c^{2} = 25 - 16 = 9$, so $c = 3$ and the foci are $(0, \\pm 3)$."
  },
  {
    q: "The centre of the ellipse $\\dfrac{(x - 2)^{2}}{9} + \\dfrac{(y + 1)^{2}}{4} = 1$ is",
    fig: FIG.frame({ minx: -3, maxx: 7, miny: -4, maxy: 3, step: 1, items: [FIG.ellipse({ cx: 2, cy: -1, a: 3, b: 2, dots: [{ p: [2, -1], c: "#0b4f4a", t: "centre (2, −1)" }] })] }),
    figCap: "The centre is the point that makes both brackets zero: (2, −1).",
    o: ["$(2, -1)$", "$(-2, 1)$", "$(2, 1)$", "$(-2, -1)$"],
    a: 0,
    e: "The shifted form is $\\dfrac{(x - h)^{2}}{a^{2}} + \\dfrac{(y - k)^{2}}{b^{2}} = 1$ with centre $(h, k)$. Matching gives $h = 2$ and $k = -1$."
  },
  {
    q: "In the ellipse, the relation between $a$, $b$ and $c$ is",
    o: ["$c^{2} = a^{2} - b^{2}$", "$c^{2} = a^{2} + b^{2}$", "$c^{2} = b^{2} - a^{2}$", "$c^{2} = a^{2}b^{2}$"],
    a: 0,
    e: "In the ellipse the largest of the three is $a$, so $c^{2} = a^{2} - b^{2}$. The sum $c^{2} = a^{2} + b^{2}$ is the hyperbola relation, and the last two are relations of neither curve."
  },
  {
    q: "The eccentricity of an ellipse is always",
    o: ["between 0 and 1", "greater than 1", "equal to 1", "negative"],
    a: 0,
    e: "$e = \\dfrac{c}{a}$ and $c < a$ because $c^{2} = a^{2} - b^{2}$. So $0 \\leq e < 1$: at 0 the ellipse is a circle, and as it approaches 1 the ellipse stretches towards a segment."
  },
  {
    q: "The vertices of the ellipse $\\dfrac{x^{2}}{36} + \\dfrac{y^{2}}{16} = 1$ are",
    fig: FIG.frame({ minx: -8, maxx: 8, miny: -6, maxy: 6, step: 2, items: [FIG.ellipse({ cx: 0, cy: 0, a: 6, b: 4, dots: [{ p: [-6, 0], c: "#0b4f4a", t: "(−6, 0)" }, { p: [6, 0], c: "#0b4f4a" }, { p: [-4.472, 0], c: "#c08a2e", t: "focus" }, { p: [4.472, 0], c: "#c08a2e" }] }), FIG.text([0, 5.2], "a = 6, b = 4, c = 2√5", "#22302d", 0, 0)] }),
    figCap: "The vertices are the ends of the major axis at (±6, 0), with the foci inside them at ±2√5.",
    o: ["$(\\pm 6, 0)$", "$(\\pm 4, 0)$", "$(0, \\pm 6)$", "$(0, \\pm 4)$"],
    a: 0,
    e: "The larger denominator 36 is under $x^{2}$, so the major axis is horizontal and $a = 6$. The vertices are the ends of the major axis: $(\\pm 6, 0)$. The points $(0, \\pm 4)$ are the co-vertices."
  },
  {
    q: "For a point on the ellipse $\\dfrac{x^{2}}{36} + \\dfrac{y^{2}}{16} = 1$, the sum of the distances to the two foci is",
    o: ["$12$", "$6$", "$8$", "$20$"],
    a: 0,
    e: "By the definition of the ellipse that sum is constant and equals the length of the major axis, $2a = 12$. It is the same for every point on the curve, which is what defines it."
  }
];
