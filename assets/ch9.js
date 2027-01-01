window.CONTENT.chapters.push({
  id: "ch9",
  num: "Lecture 9",
  title: "The parabola",
  en: "The parabola",
  summary: "The parabola as a locus equidistant from a point and a line, the four standard equations and which way each one opens, the vertex, the focus, the directrix, the axis and the latus rectum, and the shifted parabola whose vertex is not the origin.",
  blocks: [
    { t: "h", x: "1) The definition" },
    {
      t: "p",
      x: "A parabola is the set of points whose distance from a fixed point, the focus, equals their distance from a fixed line, the directrix. That single condition produces the equation, and it is also the fastest way to answer a question that gives you a focus and a directrix and asks for the curve."
    },
    { t: "f", x: "$\\text{distance to focus} = \\text{distance to directrix}$" },
    {
      t: "ar",
      x: [
        "القطع المكافئ هو مجموعة النقط اللي بعدها عن نقطة ثابتة (البؤرة Focus) بيساوي بعدها عن مستقيم ثابت (الدليل Directrix). الشرط ده هو اللي بيطلع منه كل الصور القياسية."
      ]
    },
    { t: "h", x: "2) The four standard equations" },
    {
      t: "p",
      x: "With the vertex at the origin and the axis along one of the coordinate axes, there are four cases, and the sign decides which way the parabola opens. The number $a$ is always the distance from the vertex to the focus, and also the distance from the vertex to the directrix."
    },
    {
      t: "table",
      head: ["Equation", "Opens", "Focus", "Directrix", "Axis"],
      rows: [
        ["$y^{2} = 4ax$", "right", "$(a, 0)$", "$x = -a$", "$y = 0$"],
        ["$y^{2} = -4ax$", "left", "$(-a, 0)$", "$x = a$", "$y = 0$"],
        ["$x^{2} = 4ay$", "up", "$(0, a)$", "$y = -a$", "$x = 0$"],
        ["$x^{2} = -4ay$", "down", "$(0, -a)$", "$y = a$", "$x = 0$"]
      ]
    },
    {
      t: "p",
      x: "The latus rectum is the chord through the focus perpendicular to the axis, and its length is always $4a$, the same as the coefficient in the standard form. That is the quickest check that the equation is in standard form: the number multiplying the linear term is $4a$, not $a$."
    },
    {
      t: "ex",
      title: "Example 9.1",
      lines: [
        "Find the focus, the directrix and the latus rectum of $y^{2} = 12x$.",
        "Compare with $y^{2} = 4ax$: $4a = 12$, so $a = 3$, and the parabola opens to the right.",
        "= focus $(3, 0)$, directrix $x = -3$, latus rectum $4a = 12$."
      ]
    },
    {
      t: "ex",
      title: "Example 9.2",
      lines: [
        "Find the focus and the directrix of $x^{2} = -8y$.",
        "This is $x^{2} = -4ay$ with $4a = 8$, so $a = 2$ and the parabola opens downwards.",
        "= focus $(0, -2)$, directrix $y = 2$."
      ]
    },
    {
      t: "ar",
      x: [
        "في الصورة القياسية y² = 4ax البؤرة (a, 0) والدليل x = −a، والقطع بيفتح يمين. ولو الإشارة سالبة بيفتح شمال، ولو المتغير التربيعي y بدل x بيفتح فوق أو تحت.",
        "والرقم اللي مضروب في الحد الخطي هو 4a مش a، وطول الوتر البؤري (Latus Rectum) = 4a."
      ]
    },
    { t: "h", x: "3) The shifted parabola" },
    {
      t: "p",
      x: "When the vertex is at $(h, k)$ instead of the origin, every formula moves with it. The equations become $(y - k)^{2} = 4a(x - h)$ for a horizontal axis and $(x - h)^{2} = 4a(y - k)$ for a vertical one, and the focus and the directrix shift by the same amounts."
    },
    {
      t: "ex",
      title: "Example 9.3",
      lines: [
        "Find the vertex, the focus and the directrix of $(y - 2)^{2} = 8(x + 1)$.",
        "Compare with $(y - k)^{2} = 4a(x - h)$: the vertex is $(-1, 2)$, and $4a = 8$ so $a = 2$.",
        "The axis is horizontal and $a$ is positive, so it opens to the right.",
        "= focus $(-1 + 2,\\, 2) = (1, 2)$, directrix $x = -1 - 2 = -3$."
      ]
    },
    {
      t: "note",
      x: "Read the sign of the bracket carefully. In $(y - 2)^{2}$ the vertex $y$ is $+2$, and in $(x + 1)^{2}$ the vertex $x$ is $-1$. The bracket is always minus the coordinate."
    },
    { t: "h", x: "4) Finding the equation from the geometry" },
    {
      t: "p",
      x: "If the focus and the directrix are given, the vertex is the midpoint between the focus and the directrix, and $a$ is half the distance between them. From those two numbers the standard equation is written straight away. If the vertex and the focus are given, $a$ is the distance between them and the axis is the line joining them."
    },
    {
      t: "ar",
      x: [
        "ولو معاك البؤرة والدليل: الرأس (Vertex) هو منتصف المسافة بينهم، و a هي نص المسافة بينهم، وبعدها تكتب المعادلة على طول.",
        "ولو معاك الرأس والبؤرة: a هي المسافة بينهم، والمحور هو المستقيم الواصل بينهم."
      ]
    }
  ]
});
