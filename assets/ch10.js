window.CONTENT.chapters.push({
  id: "ch10",
  num: "Lecture 10",
  title: "The ellipse",
  en: "The ellipse",
  summary: "The ellipse as a locus with a constant sum of focal distances, its standard equation, the centre, the vertices, the co-vertices, the foci, the major and minor axes, the eccentricity and the latus rectum, and the shifted ellipse whose centre is not the origin.",
  blocks: [
    { t: "h", x: "1) The definition" },
    {
      t: "p",
      x: "An ellipse is the set of points where the sum of the distances to two fixed points, the foci, is constant. That constant is the length of the major axis, $2a$, which is why every ellipse with the same major axis can be drawn with a loop of string pinned at the two foci."
    },
    { t: "f", x: "$PF_{1} + PF_{2} = 2a$" },
    {
      t: "ar",
      x: [
        "القطع الناقص هو مجموعة النقط اللي مجموع بعدها عن نقطتين ثابتتين (البؤرتين) ثابت، والثابت ده = 2a وهو طول المحور الكبير."
      ]
    },
    { t: "h", x: "2) The standard equation" },
    { t: "f", x: "$\\dfrac{x^{2}}{a^{2}} + \\dfrac{y^{2}}{b^{2}} = 1 \\qquad (a > b > 0)$" },
    {
      t: "p",
      x: "Here $a$ is the semi-major axis and $b$ the semi-minor axis. The larger denominator always sits under the axis the ellipse is stretched along: if $a^{2}$ is under $x^{2}$ the major axis is horizontal, and if the larger number is under $y^{2}$ the major axis is vertical."
    },
    {
      t: "table",
      head: ["Property", "Horizontal major axis ($a > b$)", "Vertical major axis ($b > a$)"],
      rows: [
        ["Major axis", "along $y = 0$, length $2a$", "along $x = 0$, length $2b$"],
        ["Vertices", "$(\\pm a, 0)$", "$(0, \\pm b)$"],
        ["Co-vertices", "$(0, \\pm b)$", "$(\\pm a, 0)$"],
        ["Foci", "$(\\pm c, 0)$", "$(0, \\pm c)$"],
        ["Relation", "$c^{2} = a^{2} - b^{2}$", "$c^{2} = b^{2} - a^{2}$"],
        ["Eccentricity", "$e = \\dfrac{c}{a} < 1$", "$e = \\dfrac{c}{b} < 1$"],
        ["Latus rectum", "$\\dfrac{2b^{2}}{a}$", "$\\dfrac{2a^{2}}{b}$"]
      ]
    },
    {
      t: "note",
      x: "The relation is a difference, not a sum. In the ellipse the largest of the three numbers is $a$, and $c^{2} = a^{2} - b^{2}$; in the hyperbola it is the other way round. Writing $c^{2} = a^{2} + b^{2}$ here is the mistake that costs the whole question."
    },
    {
      t: "ex",
      title: "Example 10.1",
      lines: [
        "For the ellipse $\\dfrac{x^{2}}{25} + \\dfrac{y^{2}}{9} = 1$, find the vertices, the foci, the eccentricity and the latus rectum.",
        "Here $a^{2} = 25$ and $b^{2} = 9$, so $a = 5$, $b = 3$, and the major axis is horizontal.",
        "= $c^{2} = 25 - 9 = 16$, so $c = 4$.",
        "= vertices $(\\pm 5, 0)$, foci $(\\pm 4, 0)$, $e = \\dfrac{4}{5}$, latus rectum $\\dfrac{2 \\cdot 9}{5} = \\dfrac{18}{5}$."
      ]
    },
    {
      t: "ar",
      x: [
        "في القطع الناقص x²/a² + y²/b² = 1 مع a > b: المحور الكبير أفقي طوله 2a، والرأسين (±a, 0)، والبؤرتين (±c, 0)، و c² = a² − b².",
        "والاختلاف المركزي e = c ÷ a وهو دايمًا أصغر من 1. ولو المقام الأكبر تحت y² فالمحور الكبير رأسي وكل الحسابات بتبدل.",
        "وخد بالك: في القطع الناقص c² = a² − b² (فرق)، وفي القطع الزائد c² = a² + b² (جمع)."
      ]
    },
    { t: "fig",
      svg: FIG.frame({ minx: -7, maxx: 7, miny: -5, maxy: 5, step: 1,
        items: [
          FIG.ellipse({ cx: 0, cy: 0, a: 5, b: 3, dots: [
            { p: [-4, 0], c: "#c08a2e", t: "focus" }, { p: [4, 0], c: "#c08a2e" },
            { p: [-5, 0], c: "#0b4f4a", t: "vertex" }, { p: [5, 0], c: "#0b4f4a" }
          ] }),
          FIG.text([0, 3.6], "a = 5, b = 3, c = 4", "#22302d", 0, 0)
        ] }),
      cap: "The ellipse x²/25 + y²/9 = 1: vertices at (±5, 0), foci at (±4, 0), major axis horizontal of length 10 and minor axis 6. The foci sit inside the vertices, as they always do." },
    { t: "h", x: "3) The eccentricity" },
    {
      t: "p",
      x: "The eccentricity measures how far the ellipse is from a circle. It is always between 0 and 1: at $e = 0$ the two foci coincide at the centre and the ellipse is a circle, and as $e$ approaches 1 the ellipse stretches out towards a segment. For every point on the ellipse the ratio of the distance to a focus to the distance to the corresponding directrix is exactly $e$."
    },
    { t: "fig",
      svg: FIG.frame({ minx: -6, maxx: 6, miny: -6, maxy: 6, step: 1,
        items: [
          FIG.ellipse({ cx: 0, cy: 0, a: 4, b: 5, dots: [
            { p: [0, -3], c: "#c08a2e", t: "focus" }, { p: [0, 3], c: "#c08a2e" },
            { p: [0, -5], c: "#0b4f4a", t: "vertex" }, { p: [0, 5], c: "#0b4f4a" }
          ] }),
          FIG.text([0, 5.8], "a = 4, b = 5, c = 3", "#22302d", 0, 0)
        ] }),
      cap: "The ellipse x²/16 + y²/25 = 1, where the larger number is under y², so the major axis is vertical: vertices at (0, ±5) and foci at (0, ±3)." },
    { t: "h", x: "4) The shifted ellipse" },
    {
      t: "p",
      x: "When the centre is $(h, k)$ instead of the origin, replace $x$ by $x - h$ and $y$ by $y - k$. Everything else is measured from the new centre: the vertices, the foci, the axes and the eccentricity all keep their formulas."
    },
    { t: "f", x: "$\\dfrac{(x - h)^{2}}{a^{2}} + \\dfrac{(y - k)^{2}}{b^{2}} = 1$" },
    {
      t: "ex",
      title: "Example 10.2",
      lines: [
        "Find the centre, the vertices and the foci of $\\dfrac{(x - 2)^{2}}{9} + \\dfrac{(y + 1)^{2}}{4} = 1$.",
        "The centre is $(2, -1)$, with $a = 3$ horizontal and $b = 2$ vertical.",
        "= $c^{2} = 9 - 4 = 5$, so $c = \\sqrt{5}$.",
        "= vertices $(2 \\pm 3, -1)$, that is $(5, -1)$ and $(-1, -1)$, and foci $(2 \\pm \\sqrt{5}, -1)$."
      ]
    },
    { t: "fig",
      svg: FIG.frame({ minx: -2, maxx: 6, miny: -4, maxy: 3, step: 1,
        items: [
          FIG.ellipse({ cx: 2, cy: -1, a: 3, b: 2, dots: [
            { p: [2 - 2.236, -1], c: "#c08a2e", t: "focus" }, { p: [2 + 2.236, -1], c: "#c08a2e" },
            { p: [-1, -1], c: "#0b4f4a", t: "vertex" }, { p: [5, -1], c: "#0b4f4a" }
          ] }),
          FIG.dot([2, -1], "#0b4f4a"),
          FIG.text([2, -1], "centre (2, −1)", "#0b4f4a", 0, 1.6)
        ] }),
      cap: "The shifted ellipse (x − 2)²/9 + (y + 1)²/4 = 1: centre (2, −1), vertices at (5, −1) and (−1, −1), and foci at (2 ± √5, −1)." },
    { t: "h", x: "5) Writing the equation from the data" },
    {
      t: "p",
      x: "The questions usually give two facts and ask for the equation. The two facts are almost always chosen from: the length of the major axis (which gives $a$), the length of the minor axis (which gives $b$), a focus (which gives $c$), the eccentricity (which gives the ratio $\\dfrac{c}{a}$), and a point on the curve (which you substitute). Two of those fix the equation, and the relation $c^{2} = a^{2} - b^{2}$ supplies the third number."
    },
    {
      t: "ex",
      title: "Example 10.3",
      lines: [
        "Find the equation of the ellipse with foci $(\\pm 3, 0)$ and major axis of length 10.",
        "The foci are on the $x$-axis, so the major axis is horizontal, and $2a = 10$ gives $a = 5$.",
        "= $c = 3$, so $b^{2} = a^{2} - c^{2} = 25 - 9 = 16$.",
        "= $\\dfrac{x^{2}}{25} + \\dfrac{y^{2}}{16} = 1$."
      ]
    },
    {
      t: "ar",
      x: [
        "ولو السؤال عايز معادلة القطع: الطول الكبير بيدي a، والصغير بيدي b، والبؤرة بتدي c، والاختلاف المركزي بيدي النسبة c ÷ a، والنقطة على المنحنى بتتعوض.",
        "وأي اتنين من دول مع العلاقة c² = a² − b² بيكفوا لكتابة المعادلة."
      ]
    }
  ]
});
