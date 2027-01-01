window.CONTENT.chapters.push({
  id: "ch7",
  num: "Lecture 7",
  title: "Pair of lines",
  en: "Pair of lines",
  summary: "The homogeneous equation of the second degree and the pair of lines it represents, how to separate the two lines, the angle between them, the conditions for perpendicular, coincident and real lines, and the general second-degree equation that represents a pair of lines.",
  blocks: [
    { t: "h", x: "1) The homogeneous equation of the second degree" },
    {
      t: "p",
      x: "An equation of the form $ax^{2} + 2hxy + by^{2} = 0$, with no constant term and no first-degree term on its own, is homogeneous: every term has total degree two. Because $(0, 0)$ satisfies it, any line it represents passes through the origin, and because the degree is two it represents two lines."
    },
    { t: "f", x: "$ax^{2} + 2hxy + by^{2} = 0$" },
    {
      t: "p",
      x: "Dividing by $x^{2}$ and writing $m = \\dfrac{y}{x}$ turns it into a quadratic in the slope: $bm^{2} + 2hm + a = 0$. Its two roots are the slopes of the two lines. That single step converts every question about the pair into a question about a quadratic, and the sum and product of the roots do the rest."
    },
    { t: "f", x: "$m_{1} + m_{2} = -\\dfrac{2h}{b}, \\qquad m_{1}m_{2} = \\dfrac{a}{b}$" },
    {
      t: "ar",
      x: [
        "المعادلة ax² + 2hxy + by² = 0 معادلة متجانسة من الدرجة التانية، وبتمثل مستقيمين بيمروا بنقطة الأصل، لأن (0, 0) بتحققها.",
        "ولو قسمنا على x² وحطينا m = y ÷ x، بتتحول لمعادلة تربيعية في الميل: bm² + 2hm + a = 0، وجذريها هما ميلَي المستقيمين. ومجموع الجذرين = −2h ÷ b وحاصل ضربهم = a ÷ b."
      ]
    },
    { t: "h", x: "2) Separating the two lines" },
    {
      t: "p",
      x: "When the quadratic in $m$ factors, the two lines come out immediately. For $x^{2} - 5xy + 6y^{2} = 0$, dividing by $x^{2}$ gives $1 - 5m + 6m^{2} = 0$, that is $(1 - 2m)(1 - 3m) = 0$, so the slopes are $\\dfrac{1}{2}$ and $\\dfrac{1}{3}$ and the lines are $y = \\dfrac{x}{2}$ and $y = \\dfrac{x}{3}$."
    },
    {
      t: "p",
      x: "Equivalently, factor the original expression directly: $x^{2} - 5xy + 6y^{2} = (x - 2y)(x - 3y)$, and each bracket set to zero is one of the lines. Either way the answer is the same, and the factored form is also what you need for the angle."
    },
    {
      t: "ex",
      title: "Example 7.1",
      lines: [
        "Find the two lines represented by $6x^{2} + xy - y^{2} = 0$.",
        "Factor: $6x^{2} + xy - y^{2} = (3x - y)(2x + y)$.",
        "= the lines are $y = 3x$ and $y = -2x$.",
        "Check against the roots: the sum of the slopes should be $-\\dfrac{2h}{b} = -\\dfrac{1}{-1} = 1$, and $3 + (-2) = 1$. The product should be $\\dfrac{a}{b} = \\dfrac{6}{-1} = -6$, and $3 \\times (-2) = -6$."
      ]
    },
    { t: "fig",
      svg: FIG.frame({ minx: -3, maxx: 3, miny: -6, maxy: 6, step: 1,
        items: [
          FIG.pair({ minx: -3, maxx: 3, lines: [{ m: 3 }, { m: -2 }] }),
          FIG.text([1.6, 5.2], "y = 3x", "#0f766e", 0, 0),
          FIG.text([2.1, -4.6], "y = −2x", "#0f766e", 0, 0)
        ] }),
      cap: "The pair of lines 6x² + xy − y² = 0, which factors as (3x − y)(2x + y) = 0. Both pass through the origin, and their slopes 3 and −2 satisfy the sum and product the coefficients predict." },
    { t: "h", x: "3) The angle between the two lines" },
    {
      t: "p",
      x: "Feeding the sum and the product of the slopes into the angle formula gives an expression in the coefficients alone, so the angle can be found without ever separating the lines:"
    },
    { t: "f", x: "$\\tan\\theta = \\dfrac{2\\sqrt{h^{2} - ab}}{|a + b|}$" },
    {
      t: "p",
      x: "The quantity under the root decides whether the lines are real: if $h^{2} - ab > 0$ there are two distinct real lines, if $h^{2} - ab = 0$ the two lines coincide, and if $h^{2} - ab < 0$ there is no real pair at all."
    },
    { t: "h", x: "4) The three conditions worth memorising" },
    {
      t: "table",
      head: ["Condition", "What it means", "Why"],
      rows: [
        ["$h^{2} - ab > 0$", "Two distinct real lines", "The quadratic in $m$ has two real roots"],
        ["$h^{2} = ab$", "The two lines coincide", "A repeated root, so one line twice"],
        ["$a + b = 0$", "The two lines are perpendicular", "$m_{1}m_{2} = \\dfrac{a}{b} = -1$"],
        ["$h = 0$ and $a$, $b$ opposite in sign", "The axes themselves", "$ax^{2} = -by^{2}$ gives $y = \\pm kx$"]
      ]
    },
    {
      t: "ex",
      title: "Example 7.2",
      lines: [
        "Find the angle between the lines $x^{2} - 4xy + y^{2} = 0$.",
        "Here $a = 1$, $b = 1$ and $2h = -4$, so $h = -2$.",
        "= $\\tan\\theta = \\dfrac{2\\sqrt{4 - 1}}{|1 + 1|} = \\dfrac{2\\sqrt{3}}{2} = \\sqrt{3}$.",
        "= $\\theta = 60^{\\circ}$."
      ]
    },
    {
      t: "note",
      x: "In the general equation the middle coefficient is written $2h$, not $h$. Reading $h$ as the coefficient itself is the commonest mistake in this lecture, and it changes every answer."
    },
    { t: "fig",
      svg: FIG.frame({ minx: -4, maxx: 4, miny: -4, maxy: 4, step: 1,
        items: [
          FIG.pair({ minx: -4, maxx: 4, lines: [{ m: 3.732, c: "#0f766e" }, { m: 0.268, c: "#c08a2e" }] }),
          FIG.text([2.4, 3.2], "slope 2 + √3", "#0f766e", 0, 0),
          FIG.text([3.0, 0.4], "slope 2 − √3", "#c08a2e", 0, 0)
        ] }),
      cap: "The pair x² − 4xy + y² = 0, whose slopes are 2 ± √3. The angle between them is 60°, which is what the formula 2√(h² − ab) / |a + b| gives." },
    { t: "h", x: "5) The general second-degree equation" },
    {
      t: "p",
      x: "The full second-degree equation $ax^{2} + 2hxy + by^{2} + 2gx + 2fy + c = 0$ represents a pair of lines, not necessarily through the origin, only when its coefficients satisfy one condition:"
    },
    { t: "f", x: "$abc + 2fgh - af^{2} - bg^{2} - ch^{2} = 0$" },
    {
      t: "p",
      x: "When the condition holds, the pair is found by factoring, or by treating the equation as a quadratic in one variable and forcing the discriminant to be a perfect square. Two lines that are given separately can also be combined into one equation by multiplying them: the pair through the intersection of $l_{1} = 0$ and $l_{2} = 0$ is written $l_{1}l_{2} = 0$."
    },
    {
      t: "ex",
      title: "Example 7.3",
      lines: [
        "Find the equation of the pair of lines through the origin with slopes $2$ and $3$.",
        "Each line is $y = mx$, so the pair is $(y - 2x)(y - 3x) = 0$.",
        "= $y^{2} - 5xy + 6x^{2} = 0$.",
        "Check: $a = 6$, $2h = -5$, $b = 1$, and $h^{2} - ab = \\dfrac{25}{4} - 6 > 0$, so the lines are real and distinct."
      ]
    },
    {
      t: "ar",
      x: [
        "أهم تلات حالات في الدرس: لو h² − ab > 0 فالمستقيمان حقيقيان ومختلفان، ولو h² = ab فالمستقيمان متطابقان، ولو a + b = 0 فالمستقيمان متعامدان.",
        "وزاوية الميل بين المستقيمين: tanθ = 2√(h² − ab) ÷ |a + b|، ومن غير ما نفصل المستقيمين أصلًا.",
        "والمعادلة العامة من الدرجة التانية ax² + 2hxy + by² + 2gx + 2fy + c = 0 بتمثل زوج مستقيمين بشرط abc + 2fgh − af² − bg² − ch² = 0."
      ]
    }
  ]
});
