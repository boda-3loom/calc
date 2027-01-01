window.CONTENT.chapters.push({
  id: "ch3",
  num: "Lecture 3",
  title: "Continuity",
  en: "Continuity",
  summary: "The three conditions a function has to meet to be continuous at a point, the difference between the three kinds of discontinuity, which functions are continuous without any work, the algebra of continuity, and the intermediate value theorem that guarantees a root.",
  blocks: [
    { t: "h", x: "1) Continuous at a point" },
    {
      t: "p",
      x: "A function is continuous at $a$ when the graph has no break, no hole and no jump there. Formally that is three conditions at once, and all three have to hold:"
    },
    {
      t: "table",
      head: ["Condition", "What it says", "What goes wrong without it"],
      rows: [
        ["$f(a)$ is defined", "The point is in the domain", "A hole in the graph"],
        ["$\\lim\\limits_{x \\to a} f(x)$ exists", "The two sides agree", "A jump or an asymptote"],
        ["$\\lim\\limits_{x \\to a} f(x) = f(a)$", "The limit is the value", "A hole with a point above or below it"]
      ]
    },
    { t: "f", x: "$f$ continuous at $a$ $\\iff$ $f(a)$ defined, $\\lim\\limits_{x \\to a} f(x) = L$, and $L = f(a)$" },
    {
      t: "ar",
      x: [
        "الدالة تكون متصلة عند نقطة لو الرسم مافيهوش فاصل ولا خرم ولا قفزة عندها، وده بيتحقق بثلاث شروط مع بعض: الدالة معرّفة عند النقطة، والنهاية موجودة، والنهاية بتساوي قيمة الدالة.",
        "ولو أي شرط من التلاتة وقع، الدالة غير متصلة عند النقطة، ونوع عدم الاتصال بيتحدد من الشرط اللي وقع."
      ]
    },
    { t: "h", x: "2) The three kinds of discontinuity" },
    {
      t: "p",
      x: "A removable discontinuity is a hole: the limit exists but the value is missing or in the wrong place, so redefining $f(a)$ to be the limit repairs it. A jump discontinuity has two one-sided limits that exist and disagree. An infinite discontinuity comes from a denominator vanishing, and the graph runs off along a vertical asymptote."
    },
    {
      t: "ex",
      title: "Example 3.1",
      lines: [
        "Where is $f(x) = \\dfrac{x^{2} - 4}{x - 2}$ discontinuous, and how would you repair it?",
        "The function is undefined at $x = 2$, so it fails the first condition there.",
        "But $\\dfrac{x^{2} - 4}{x - 2} = x + 2$ for every other $x$, so $\\lim\\limits_{x \\to 2} f(x) = 4$.",
        "= a removable discontinuity; defining $f(2) = 4$ makes the function continuous at 2."
      ]
    },
    {
      t: "ex",
      title: "Example 3.2",
      lines: [
        "Find $k$ so that $f(x) = x + 2$ for $x \\leq 1$ and $f(x) = kx$ for $x > 1$ is continuous at $x = 1$.",
        "From the left: $f(1) = 1 + 2 = 3$. From the right: $\\lim\\limits_{x \\to 1^{+}} kx = k$.",
        "Continuity needs the two sides equal, so $k = 3$."
      ]
    },
    { t: "h", x: "3) What is continuous without any work" },
    {
      t: "p",
      x: "Polynomials are continuous everywhere. Rational functions are continuous everywhere except where the denominator vanishes. Roots, exponentials, logarithms and trigonometric functions are continuous on their domains. $\\sin x$ and $\\cos x$ are continuous everywhere, $\\tan x$ everywhere except $\\frac{\\pi}{2} + k\\pi$, and $\\ln x$ only for $x > 0$."
    },
    {
      t: "p",
      x: "Continuity is preserved by arithmetic: if $f$ and $g$ are continuous at $a$ then so are $f + g$, $f - g$, $fg$, and $\\dfrac{f}{g}$ as long as $g(a) \\neq 0$. A composition of continuous functions is continuous, which is why $\\sin(x^{2} + 1)$ and $\\sqrt{x^{2} + 1}$ give no trouble."
    },
    {
      t: "note",
      x: "Continuity on a closed interval $[a, b]$ means continuous at every interior point, continuous from the right at $a$ and from the left at $b$. The ends are one-sided, and that is exactly how they are marked."
    },
    { t: "h", x: "4) Continuity and differentiability" },
    {
      t: "p",
      x: "Differentiable implies continuous: if a derivative exists at a point the graph has a tangent there, so it cannot have a break. The converse fails, and $f(x) = |x|$ at zero is the example that proves it: the function is continuous, the two one-sided limits agree, but the slope jumps from $-1$ to $1$ and there is no derivative."
    },
    { t: "f", x: "differentiable at $a$ $\\implies$ continuous at $a$, but not the other way round" },
    { t: "h", x: "5) The intermediate value theorem" },
    {
      t: "p",
      x: "If $f$ is continuous on $[a, b]$ and $N$ lies between $f(a)$ and $f(b)$, then there is at least one $c$ in $(a, b)$ with $f(c) = N$. The graph cannot get from one side of $N$ to the other without crossing it. The useful special case is the root: if $f(a)$ and $f(b)$ have opposite signs, the equation $f(x) = 0$ has a root between them."
    },
    {
      t: "ex",
      title: "Example 3.3",
      lines: [
        "Show that $x^{3} + x - 1 = 0$ has a root between 0 and 1.",
        "Let $f(x) = x^{3} + x - 1$, a polynomial, so it is continuous everywhere.",
        "= $f(0) = -1 < 0$ and $f(1) = 1 > 0$.",
        "The two values have opposite signs, so by the intermediate value theorem there is a $c$ in $(0, 1)$ with $f(c) = 0$."
      ]
    },
    {
      t: "ar",
      x: [
        "الدوال كثيرة الحدود متصلة في كل مكان، والكسرية متصلة ما عدا عند أصفار المقام، والجذر والأسي واللوغاريتم والمثلثية متصلة على مجالها.",
        "والاتصال محفوظ بالجمع والضرب والقسمة (بشرط ألا يكون المقام صفرًا) وبالتركيب. والاشتقاق أقوى من الاتصال: كل دالة قابلة للاشتقاق متصلة، لكن مش كل متصلة قابلة للاشتقاق، و|x| عند الصفر هي المثال الشهير.",
        "ونظرية القيمة المتوسطة (Intermediate Value Theorem): لو الدالة متصلة على [a, b] وقيمتها عند الطرفين بإشارتين مختلفتين، فالمعادلة لها جذر بينهم."
      ]
    }
  ]
});
