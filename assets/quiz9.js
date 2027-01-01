window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch9 = [
  {
    q: "The focus of the parabola $y^{2} = 12x$ is",
    fig: FIG.frame({ minx: -6, maxx: 9, miny: -8, maxy: 8, step: 2, items: [FIG.parabola({ a: 3, tMax: 1.6 }), FIG.dot([3, 0], "#c08a2e"), FIG.text([3, 0], "focus (3, 0)", "#c08a2e", 0, -0.9), FIG.dashed([-3, -7], [-3, 7], "#b0392f", "x = −3", [-3, 6.4])] }),
    figCap: "Here 4a = 12, so a = 3: focus (3, 0) and directrix x = −3.",
    o: ["$(3, 0)$", "$(12, 0)$", "$(0, 3)$", "$(6, 0)$"],
    a: 0,
    e: "Compare with $y^{2} = 4ax$: $4a = 12$, so $a = 3$. The parabola opens to the right and the focus is $(a, 0) = (3, 0)$."
  },
  {
    q: "The directrix of $y^{2} = -8x$ is",
    fig: FIG.frame({ minx: -8, maxx: 6, miny: -7, maxy: 7, step: 2, items: [FIG.parabola({ a: 2, tMax: 1.8, flipX: true }), FIG.dot([-2, 0], "#c08a2e"), FIG.text([-2, 0], "focus (−2, 0)", "#c08a2e", 0.5, -0.9), FIG.dashed([2, -6], [2, 6], "#b0392f", "x = 2", [2, 5.4])] }),
    figCap: "The minus sign opens the parabola to the left, so the focus is (−2, 0) and the directrix is x = 2.",
    o: ["$x = 2$", "$x = -2$", "$y = 2$", "$x = -8$"],
    a: 0,
    e: "This is $y^{2} = -4ax$ with $4a = 8$, so $a = 2$ and it opens to the left. The focus is $(-2, 0)$ and the directrix is $x = a = 2$."
  },
  {
    q: "The parabola $x^{2} = 16y$ opens",
    fig: FIG.frame({ minx: -8, maxx: 8, miny: -2, maxy: 10, step: 2, items: [FIG.parabola({ a: 4, vertical: true, tMax: 1.5 }), FIG.dot([0, 4], "#c08a2e"), FIG.text([0, 4], "focus (0, 4)", "#c08a2e", 0, -0.9)] }),
    figCap: "With x² and a positive 4a, the parabola opens upward, with focus (0, 4).",
    o: ["upwards with focus $(0, 4)$", "downwards with focus $(0, -4)$", "right with focus $(4, 0)$", "upwards with focus $(0, 16)$"],
    a: 0,
    e: "The square is on $x$, so the axis is vertical. $4a = 16$ gives $a = 4$ and the sign is positive, so it opens upwards with focus $(0, 4)$ and directrix $y = -4$."
  },
  {
    q: "The length of the latus rectum of $y^{2} = 20x$ is",
    o: ["$20$", "$10$", "$5$", "$40$"],
    a: 0,
    e: "The latus rectum is $4a$, and for the standard form $y^{2} = 4ax$ the coefficient of $x$ is exactly $4a$. So it is 20, while $a = 5$ is the focal distance."
  },
  {
    q: "The vertex of $(y - 2)^{2} = 8(x + 1)$ is",
    fig: FIG.frame({ minx: -4, maxx: 6, miny: -4, maxy: 9, step: 1, items: [FIG.parabola({ a: 2, tMax: 1.6, shift: [-1, 2] }), FIG.dot([-1, 2], "#b0392f"), FIG.text([-1, 2], "vertex (−1, 2)", "#b0392f", 0.5, -0.9), FIG.dot([1, 2], "#c08a2e"), FIG.text([1, 2], "focus (1, 2)", "#c08a2e", 0, 1.6)] }),
    figCap: "The parabola is shifted: vertex (−1, 2), and the focus sits 2 to the right of it.",
    o: ["$(-1, 2)$", "$(1, -2)$", "$(2, -1)$", "$(-2, 1)$"],
    a: 0,
    e: "The standard shifted form is $(y - k)^{2} = 4a(x - h)$ with vertex $(h, k)$. Matching gives $h = -1$ and $k = 2$, so the vertex is $(-1, 2)$."
  },
  {
    q: "For the same parabola $(y - 2)^{2} = 8(x + 1)$, the focus is",
    o: ["$(1, 2)$", "$(-3, 2)$", "$(-1, 4)$", "$(3, 2)$"],
    a: 0,
    e: "$4a = 8$ so $a = 2$, the axis is horizontal, and the parabola opens to the right. The focus is $a$ to the right of the vertex: $(-1 + 2, 2) = (1, 2)$, and the directrix is $x = -3$."
  },
  {
    q: "A parabola with focus $(0, -3)$ and directrix $y = 3$ has the equation",
    fig: FIG.frame({ minx: -7, maxx: 7, miny: -7, maxy: 6, step: 1, items: [FIG.parabola({ a: 3, vertical: true, flipY: true, tMax: 1.5 }), FIG.dot([0, -3], "#c08a2e"), FIG.text([0, -3], "focus (0, −3)", "#c08a2e", 0, 1.6), FIG.dashed([-6, 3], [6, 3], "#b0392f", "y = 3", [5.4, 3])] }),
    figCap: "The focus is 3 below the directrix, so the vertex is the origin and the parabola opens downward: x² = −12y.",
    o: ["$x^{2} = -12y$", "$y^{2} = -12x$", "$x^{2} = 12y$", "$y^{2} = 12x$"],
    a: 0,
    e: "The vertex is the midpoint between the focus and the directrix, so it is the origin, and $a = 3$. The focus is below the vertex on the $y$-axis, so the parabola opens downwards: $x^{2} = -4ay = -12y$."
  },
  {
    q: "The point $(2, 4)$ lies on which parabola?",
    o: ["$y^{2} = 8x$", "$y^{2} = 4x$", "$x^{2} = 4y$", "$y^{2} = -8x$"],
    a: 0,
    e: "Substitute $x = 2$ and $y = 4$. For $y^{2} = 8x$: $16 = 16$, so the point is on it. The others fail: $y^{2} = 4x$ gives $16 \neq 8$, $x^{2} = 4y$ gives $4 \neq 16$, and the last has a negative right side."
  },
  {
    q: "The distance from the focus to the directrix of $y^{2} = 20x$ is",
    o: ["$10$", "$5$", "$20$", "$2$"],
    a: 0,
    e: "$4a = 20$ so $a = 5$. The focus is at distance $a$ from the vertex on one side and the directrix at distance $a$ on the other, so the distance between them is $2a = 10$."
  },
  {
    q: "The axis of the parabola $x^{2} = 8y$ is",
    o: ["the $y$-axis", "the $x$-axis", "the line $y = 8$", "the line $x = 2$"],
    a: 0,
    e: "The square is on $x$ and the linear term is $y$, so the parabola opens along the $y$-axis. Its axis is the line through the vertex and the focus, which is the $y$-axis, $x = 0$."
  }
];
