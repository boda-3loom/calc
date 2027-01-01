window.CONTENT.chapters.push({
  id: "ch8",
  num: "Lecture 8",
  title: "The circle",
  en: "The circle",
  summary: "The equation of a circle in its standard and general forms, how to read the centre and the radius out of either, the tangent and the normal at a point, the condition for a line to touch a circle, the length of a tangent, and the condition for two circles to be orthogonal.",
  blocks: [
    { t: "h", x: "1) The equation of a circle" },
    {
      t: "p",
      x: "A circle is the set of points a fixed distance from a fixed point. Squaring the distance formula gives the standard equation, where $(\\alpha, \\beta)$ is the centre and $r$ the radius."
    },
    { t: "f", x: "$(x - \\alpha)^{2} + (y - \\beta)^{2} = r^{2}$" },
    {
      t: "p",
      x: "Expanded, the same circle is written in the general form, and the centre and radius are read straight from the coefficients:"
    },
    { t: "f", x: "$x^{2} + y^{2} + 2gx + 2fy + c = 0 \\qquad$ centre $(-g, -f)$, radius $\\sqrt{g^{2} + f^{2} - c}$" },
    {
      t: "p",
      x: "The two coefficients of $x^{2}$ and $y^{2}$ must be equal, and there must be no $xy$ term, or the equation is not a circle at all. The quantity under the root also decides the shape: positive gives a real circle, zero gives a single point, and negative gives no real graph."
    },
    {
      t: "ex",
      title: "Example 8.1",
      lines: [
        "Find the centre and the radius of $x^{2} + y^{2} - 6x + 4y - 12 = 0$.",
        "Here $2g = -6$ so $g = -3$, and $2f = 4$ so $f = 2$, and $c = -12$.",
        "= centre $(3, -2)$ and radius $\\sqrt{9 + 4 + 12} = \\sqrt{25} = 5$."
      ]
    },
    {
      t: "ar",
      x: [
        "معادلة الدائرة: (x − α)² + (y − β)² = r²، والمركز (α, β) ونصف القطر r. وفي الصورة العامة x² + y² + 2gx + 2fy + c = 0 المركز (−g, −f) ونصف القطر جذر(g² + f² − c).",
        "ولازم معامل x² يساوي معامل y² ومفيش حد xy، وإلا المعادلة مش دائرة."
      ]
    },
    { t: "fig",
      svg: FIG.frame({ minx: -3, maxx: 9, miny: -8, maxy: 4, step: 1,
        items: [
          FIG.circle({ cx: 3, cy: -2, r: 5, radiusTo: [6, 2], radiusLabel: "r = 5", centreLabel: "(3, −2)" })
        ] }),
      cap: "The circle x² + y² − 6x + 4y − 12 = 0, with centre (3, −2) and radius 5. The dashed segment is the radius, and every tangent at the marked point is perpendicular to it." },
    { t: "h", x: "2) The tangent at a point on the circle" },
    {
      t: "p",
      x: "The tangent at a point of the circle is perpendicular to the radius drawn to that point, so its slope is the negative reciprocal of the radius slope. The equation can also be written directly from the circle's equation by the $T = 0$ rule: replace $x^{2}$ by $xx_{1}$, $y^{2}$ by $yy_{1}$, $x$ by $\\dfrac{x + x_{1}}{2}$ and $y$ by $\\dfrac{y + y_{1}}{2}$."
    },
    { t: "f", x: "$xx_{1} + yy_{1} + g(x + x_{1}) + f(y + y_{1}) + c = 0$" },
    {
      t: "ex",
      title: "Example 8.2",
      lines: [
        "Find the tangent to $x^{2} + y^{2} = 25$ at the point $(3, 4)$.",
        "The radius to $(3, 4)$ has slope $\\dfrac{4}{3}$, so the tangent has slope $-\\dfrac{3}{4}$.",
        "= $y - 4 = -\\dfrac{3}{4}(x - 3)$, which is $3x + 4y = 25$.",
        "The $T = 0$ rule gives the same line in one line: $3x + 4y = 25$."
      ]
    },
    { t: "fig",
      svg: FIG.frame({ minx: -6, maxx: 6, miny: -6, maxy: 6, step: 1,
        items: [
          FIG.circle({ cx: 0, cy: 0, r: 5, centre: false }),
          FIG.line({ m: -0.75, b: 6.25, minx: -6, maxx: 6 }),
          FIG.dashed([0, 0], [3, 4], "#c08a2e"),
          FIG.dot([3, 4], "#c08a2e"),
          FIG.text([3, 4], "(3, 4)", "#c08a2e", 0, -0.8),
          FIG.text([-5.4, 5.2], "3x + 4y = 25", "#0f766e", 0, 0)
        ] }),
      cap: "The line 3x + 4y = 25 touching x² + y² = 25 at (3, 4). The dashed radius and the line meet at a right angle, and the distance from the centre to the line is exactly 5." },
    { t: "h", x: "3) When a line touches a circle" },
    {
      t: "p", x: "A line is a tangent exactly when the perpendicular distance from the centre to the line equals the radius. That single condition replaces the whole discriminant argument, and it is the fastest way to find the unknown in a tangency question."
    },
    { t: "f", x: "$d = \\dfrac{|a\\alpha + b\\beta + c|}{\\sqrt{a^{2} + b^{2}}} = r$" },
    {
      t: "ex",
      title: "Example 8.3",
      lines: [
        "Show that the line $3x + 4y = 25$ touches the circle $x^{2} + y^{2} = 25$.",
        "The centre is $(0, 0)$ and the radius is 5.",
        "= $d = \\dfrac{|3(0) + 4(0) - 25|}{\\sqrt{9 + 16}} = \\dfrac{25}{5} = 5$.",
        "The distance equals the radius, so the line is a tangent."
      ]
    },
    { t: "h", x: "4) The length of a tangent from an outside point" },
    {
      t: "p",
      x: "From a point $P(x_{1}, y_{1})$ outside the circle the tangent length is found from the right triangle formed with the radius: the tangent, the radius and the line to the centre. So it is the square root of the power of the point."
    },
    { t: "f", x: "$L = \\sqrt{x_{1}^{2} + y_{1}^{2} + 2gx_{1} + 2fy_{1} + c}$" },
    { t: "fig",
      svg: FIG.frame({ minx: -5, maxx: 5, miny: -5, maxy: 5, step: 1,
        items: [
          FIG.circle({ cx: 0, cy: 0, r: 2.828, centre: false }),
          FIG.line({ m: 1, b: 4, minx: -5, maxx: 5 }),
          FIG.dot([-2, 2], "#c08a2e"),
          FIG.text([-2, 2], "contact", "#c08a2e", 1, -0.8),
          FIG.text([2.2, 4.6], "y = x + 4", "#0f766e", 0, 0)
        ] }),
      cap: "The line y = x + 4 touching the circle x² + y² = 8. The tangency condition |c| / √2 = 2√2 gives c = ±4, and the contact point here is (−2, 2)." },
    { t: "h", x: "5) Two circles, and the orthogonal condition" },
    {
      t: "p",
      x: "Two circles can meet in two points, touch, or miss each other, and the test compares the distance between the centres with the sum and the difference of the radii. Two circles are orthogonal when the tangents at a meeting point are perpendicular, which happens exactly when the radius of each passes through the centre of the other:"
    },
    { t: "f", x: "$2g_{1}g_{2} + 2f_{1}f_{2} = c_{1} + c_{2}$" },
    {
      t: "p",
      x: "For concentric circles $g$ and $f$ are the same in both and only $c$ differs, so the radii differ but the centre does not. The common chord of two circles is found by subtracting their equations, which removes the squared terms and leaves a straight line."
    },
    {
      t: "note",
      x: "Before answering any circle question, write the centre and the radius down. Almost every part, tangency, tangent length, orthogonality, the common chord, is a statement about those two numbers."
    },
    {
      t: "ar",
      x: [
        "المماس عند نقطة على الدائرة عمودي على نصف القطر، وقاعدته T = 0: نستبدل x² بـ xx₁ و y² بـ yy₁ و x بـ (x + x₁) ÷ 2 و y بـ (y + y₁) ÷ 2.",
        "والمستقيم يمس الدائرة لما المسافة من المركز للمستقيم تساوي نصف القطر. وطول المماس من نقطة خارجية = جذر(x₁² + y₁² + 2gx₁ + 2fy₁ + c).",
        "والدائرتان متعامدتان بشرط 2g₁g₂ + 2f₁f₂ = c₁ + c₂، والوتر المشترك بين دائرتين بنطرح معادتيهم."
      ]
    }
  ]
});
