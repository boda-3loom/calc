window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch10 = [
  {
    q: "The foci of the ellipse $\\dfrac{x^{2}}{25} + \\dfrac{y^{2}}{9} = 1$ are",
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
    o: ["$(0, \\pm 3)$", "$(\\pm 3, 0)$", "$(0, \\pm 5)$", "$(\\pm 4, 0)$"],
    a: 0,
    e: "The larger denominator, 25, is under $y^{2}$, so the major axis is vertical and the foci lie on the $y$-axis. $c^{2} = 25 - 16 = 9$, so $c = 3$ and the foci are $(0, \\pm 3)$."
  },
  {
    q: "The centre of the ellipse $\\dfrac{(x - 2)^{2}}{9} + \\dfrac{(y + 1)^{2}}{4} = 1$ is",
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
