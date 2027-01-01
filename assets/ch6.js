window.CONTENT.chapters.push({
  id: "ch6",
  num: "Lecture 6",
  title: "Straight lines",
  en: "Straight lines",
  summary: "Coordinates in the plane, the distance between two points, the division of a segment and the midpoint, the slope and the conditions for collinearity, every form of the equation of a line, parallel and perpendicular lines, the angle between two lines, and the distance from a point to a line.",
  blocks: [
    { t: "h", x: "1) Coordinates, and the distance between two points" },
    {
      t: "p",
      x: "A point in the plane is an ordered pair $(x, y)$: the first number is the horizontal distance from the $y$-axis, the second the vertical distance from the $x$-axis. The four quadrants are counted anticlockwise from the top right, and the signs of the two coordinates tell you which one you are in."
    },
    {
      t: "p",
      x: "The distance between two points comes straight from Pythagoras: the horizontal difference and the vertical difference are the two legs, and the distance is the hypotenuse."
    },
    { t: "f", x: "$d = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$" },
    {
      t: "ex",
      title: "Example 6.1",
      lines: [
        "Find the distance between $A(1, 2)$ and $B(4, 6)$.",
        "= $d = \\sqrt{(4 - 1)^{2} + (6 - 2)^{2}} = \\sqrt{9 + 16}$.",
        "= $\\sqrt{25} = 5$."
      ]
    },
    {
      t: "ar",
      x: [
        "المسافة بين نقطتين بتيجي من فيثاغورس: الفرق في x والفرق في y هما ضلعي القائمة، والمسافة هي الوتر.",
        "والنقطة (x, y): الأولى المسافة الأفقية من محور y والتانية المسافة الرأسية من محور x."
      ]
    },
    { t: "h", x: "2) Dividing a segment, and the midpoint" },
    {
      t: "p",
      x: "If a point $P$ divides the segment from $A(x_{1}, y_{1})$ to $B(x_{2}, y_{2})$ internally in the ratio $m_{1} : m_{2}$, then its coordinates are the weighted averages of the ends, weighted the other way round from the ratio."
    },
    { t: "f", x: "$P = \\left(\\dfrac{m_{1}x_{2} + m_{2}x_{1}}{m_{1} + m_{2}},\\; \\dfrac{m_{1}y_{2} + m_{2}y_{1}}{m_{1} + m_{2}}\\right)$" },
    {
      t: "p",
      x: "The midpoint is the special case $m_{1} = m_{2} = 1$, which gives the plain average of the two points: $\\left(\\dfrac{x_{1} + x_{2}}{2}, \\dfrac{y_{1} + y_{2}}{2}\\right)$. For an external division the same formula is used with one of the ratios negative."
    },
    {
      t: "ex",
      title: "Example 6.2",
      lines: [
        "Find the point that divides the segment from $A(1, 1)$ to $B(4, 7)$ internally in the ratio $1 : 2$.",
        "Here $m_{1} = 1$, $m_{2} = 2$, and the sum is 3.",
        "= $x = \\dfrac{1(4) + 2(1)}{3} = 2$ and $y = \\dfrac{1(7) + 2(1)}{3} = 3$.",
        "= the point is $(2, 3)$, which is closer to $A$, as a ratio of 1 to 2 should be."
      ]
    },
    { t: "h", x: "3) The slope, and collinear points" },
    {
      t: "p",
      x: "The slope of a line is the tangent of the angle it makes with the positive $x$-axis, and it is computed from any two points on it:"
    },
    { t: "f", x: "$m = \\dfrac{y_{2} - y_{1}}{x_{2} - x_{1}} = \\tan\\theta$" },
    {
      t: "p",
      x: "A positive slope rises to the right, a negative slope falls, a zero slope is horizontal, and a vertical line has no slope at all because the denominator is zero. Three points are collinear exactly when the slope between the first two equals the slope between the last two, and the area of the triangle they form is zero."
    },
    {
      t: "note",
      x: "A vertical line is written $x = a$, not $y = ma + c$, because it has no slope. That exception has to be handled separately in every question about slopes."
    },
    { t: "h", x: "4) The equation of a line" },
    {
      t: "table",
      head: ["Form", "Equation", "When to use it"],
      rows: [
        ["Slope and a point", "$y - y_{1} = m(x - x_{1})$", "You have the slope and one point"],
        ["Two points", "$\\dfrac{y - y_{1}}{y_{2} - y_{1}} = \\dfrac{x - x_{1}}{x_{2} - x_{1}}$", "You have two points"],
        ["Slope and intercept", "$y = mx + c$", "You have the slope and the $y$-intercept"],
        ["Intercepts", "$\\dfrac{x}{a} + \\dfrac{y}{b} = 1$", "You have both intercepts"],
        ["General", "$ax + by + c = 0$", "The standard form, slope $-\\dfrac{a}{b}$"]
      ]
    },
    {
      t: "ex",
      title: "Example 6.3",
      lines: [
        "Find the equation of the line through $A(1, 1)$ and $B(3, 5)$.",
        "The slope is $m = \\dfrac{5 - 1}{3 - 1} = 2$.",
        "Point-slope with $A$: $y - 1 = 2(x - 1)$, so $y = 2x - 1$.",
        "Check with $B$: $2(3) - 1 = 5$. Correct."
      ]
    },
    { t: "fig",
      svg: FIG.frame({ minx: -1, maxx: 6, miny: -2, maxy: 7, step: 1,
        items: [
          FIG.line({ m: 2, b: -1, minx: -1, maxx: 6, from: [1, 1], to: [3, 5] }),
          FIG.text([3.2, 5.3], "slope = 2", "#c08a2e", 0, 0)
        ] }),
      cap: "The line through (1, 1) and (3, 5): the run is 2 and the rise is 4, so the slope is 2 and the equation is y = 2x − 1." },
    { t: "h", x: "5) Parallel and perpendicular lines" },
    { t: "f", x: "parallel: $m_{1} = m_{2}$ $\\qquad$ perpendicular: $m_{1}m_{2} = -1$" },
    {
      t: "p",
      x: "For perpendicular lines the second slope is the negative reciprocal of the first, so a line perpendicular to one of slope $\\dfrac{2}{3}$ has slope $-\\dfrac{3}{2}$. In the general form $ax + by + c = 0$ the slope is $-\\dfrac{a}{b}$, which makes both conditions quick to check."
    },
    { t: "fig",
      svg: FIG.frame({ minx: -3, maxx: 5, miny: -3, maxy: 5, step: 1,
        items: [
          FIG.line({ m: 2/3, b: 0.5, minx: -3, maxx: 5 }),
          FIG.line({ m: -3/2, b: 1, minx: -3, maxx: 5 }),
          FIG.text([3.1, 2.6], "slope 2/3", "#0f766e", 0, 0),
          FIG.text([1.1, 2.4], "slope −3/2", "#0f766e", 0, 0)
        ] }),
      cap: "Two perpendicular lines. The slopes 2/3 and −3/2 multiply to −1, which is the whole test for perpendicularity." },
    { t: "h", x: "6) The angle between two lines" },
    { t: "f", x: "$\\tan\\theta = \\left|\\dfrac{m_{2} - m_{1}}{1 + m_{1}m_{2}}\\right|$" },
    {
      t: "p",
      x: "The absolute value gives the acute angle, which is the one usually asked for. If the denominator vanishes the lines are perpendicular and the angle is $90^{\\circ}$; if the numerator vanishes they are parallel and the angle is zero."
    },
    { t: "fig",
      svg: FIG.frame({ minx: -1, maxx: 5, miny: -1, maxy: 4.5, step: 1,
        items: [
          FIG.line({ m: -0.75, b: 2.5, minx: -1, maxx: 5 }),
          FIG.dot([1, 2], "#b0392f"),
          FIG.text([1, 2], "P(1, 2)", "#b0392f", 0, -0.8),
          FIG.dashed([1, 2], [0.88, 1.84], "#c08a2e"),
          FIG.text([0.4, 2.1], "d = 1/5", "#c08a2e", 0, 0)
        ] }),
      cap: "The perpendicular distance from P(1, 2) to the line 3x + 4y = 10. The distance formula gives 1/5, and the perpendicular is the shortest segment from the point to the line." },
    { t: "h", x: "7) The distance from a point to a line" },
    {
      t: "p",
      x: "The perpendicular distance from a point to a line is one of the most used formulas in the whole course, because it is how tangency to a circle and the properties of a triangle are tested:"
    },
    { t: "f", x: "$d = \\dfrac{|ax_{1} + by_{1} + c|}{\\sqrt{a^{2} + b^{2}}}$" },
    {
      t: "ex",
      title: "Example 6.4",
      lines: [
        "Find the distance from $(1, 2)$ to the line $3x + 4y - 10 = 0$.",
        "= $d = \\dfrac{|3(1) + 4(2) - 10|}{\\sqrt{9 + 16}} = \\dfrac{|3 + 8 - 10|}{5}$.",
        "= $\\dfrac{1}{5}$."
      ]
    },
    {
      t: "ar",
      x: [
        "المسافة بين نقطتين: جذر مجموع مربعي الفرقين. ونقطة تقسيم قطعة بنسبة m1 : m2 داخليًا: (m1x2 + m2x1) ÷ (m1 + m2)، والمنتصف حالة خاصة بنسبة 1 : 1.",
        "والميل m = (y2 − y1) ÷ (x2 − x1)، والمستقيم الرأسي مالهوش ميل. والمتوازيان ميلهم متساوي، والمتعامدان حاصل ضرب ميلهم = −1.",
        "والميل في الصورة العامة ax + by + c = 0 يساوي −a ÷ b، والمسافة من نقطة لمستقيم = |ax₁ + by₁ + c| ÷ جذر(a² + b²)."
      ]
    }
  ]
});
