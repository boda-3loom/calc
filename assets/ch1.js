window.CONTENT.chapters.push({
  id: "ch1",
  num: "Lecture 1",
  title: "Functions",
  en: "Functions",
  summary: "What a function is, the domain and the range, how to find both without guessing, the types of functions the course uses, and the properties that get asked about: increasing and decreasing, even and odd, one-to-one, the inverse, and the composition of two functions.",
  blocks: [
    { t: "h", x: "1) What a function is" },
    {
      t: "p",
      x: "A function from a set $A$ to a set $B$ is a rule that gives every element of $A$ exactly one element of $B$. The set $A$ is the domain, the set of all the values the rule actually produces is the range, and $B$ is the codomain, which only has to be big enough to contain the range. We write $f : A \\to B$ and $y = f(x)$."
    },
    {
      t: "p",
      x: "The two words that carry the whole definition are exactly one. One input cannot give two outputs, and every input in the domain must be used. That is why $y^{2} = x$ is not a function of $x$: at $x = 4$ it gives both $y = 2$ and $y = -2$."
    },
    { t: "f", x: "$f : A \\to B, \\qquad y = f(x), \\qquad D_{f} = A, \\qquad R_{f} = \\{f(x) : x \\in A\\}$" },
    {
      t: "ar",
      x: [
        "الدالة (Function) هي قاعدة بتربط كل عنصر في مجموعة معينة بعنصر واحد فقط في مجموعة تانية. المجموعة الأولى اسمها المجال (Domain)، ومجموعة النواتج الفعلية اسمها المدى (Range).",
        "الكلمة المهمة هي «عنصر واحد فقط»: كل مدخل له مخرج واحد، وكل عنصر في المجال لازم يتستخدم. ولهذا y² = x مش دالة في x، لأن عند x = 4 بتدي قيمتين: 2 و −2."
      ]
    },
    { t: "h", x: "2) The vertical line test" },
    {
      t: "p",
      x: "A curve in the plane is the graph of a function of $x$ exactly when no vertical line meets it twice. A vertical line is a single input, so two meetings mean two outputs. The circle $x^{2} + y^{2} = 25$ fails the test, and so does the parabola $x = y^{2}$; the parabola $y = x^{2}$ passes it everywhere."
    },
    {
      t: "note",
      x: "The vertical line test answers only whether the curve is a function. Whether it is one-to-one is a different question, and that one needs horizontal lines."
    },
    { t: "h", x: "3) Finding the domain" },
    {
      t: "p",
      x: "The domain is every real number the rule can be applied to. Three things can stop a number from being allowed, and the whole method is to look for them one at a time:"
    },
    {
      t: "table",
      head: ["What stops it", "Where it happens", "What you solve"],
      rows: [
        ["Division by zero", "A variable in a denominator", "Denominator $\\neq 0$"],
        ["An even root of a negative", "Square roots and fourth roots", "What is under the root $\\geq 0$"],
        ["A logarithm of a non-positive number", "$\\ln$ or $\\log$ of an expression", "What is inside the log $> 0$"]
      ]
    },
    {
      t: "ex",
      title: "Example 1.1",
      lines: [
        "Find the domain of $f(x) = \\dfrac{\\sqrt{x + 3}}{x - 2}$.",
        "Two conditions: the root needs $x + 3 \\geq 0$, so $x \\geq -3$; the denominator needs $x - 2 \\neq 0$, so $x \\neq 2$.",
        "= $D_{f} = [-3, 2) \\cup (2, \\infty)$."
      ]
    },
    {
      t: "ex",
      title: "Example 1.2",
      lines: [
        "Find the domain of $f(x) = \\ln(9 - x^{2})$.",
        "The inside must be positive: $9 - x^{2} > 0$, so $x^{2} < 9$, so $-3 < x < 3$.",
        "= $D_{f} = (-3, 3)$, and the ends are open because at $x = \\pm 3$ the log is $\\ln 0$, which does not exist."
      ]
    },
    {
      t: "ar",
      x: [
        "المجال هو كل الأرقام الحقيقية اللي القاعدة تشتغل عليها. وفي ثلاث حاجات بس تمنع رقم: القسمة على صفر، والجذر الزوجي لعدد سالب، ولوغاريتم عدد غير موجب.",
        "الطريقة كلها: شوف كل شرط لوحده، حلّه، وبعدين خد التقاطع. في المثال الأول شرطين: اللي تحت الجذر ≥ 0 والمقام ≠ 0، فطلع المجال [−3, 2) ∪ (2, ∞)."
      ]
    },
    { t: "h", x: "4) Finding the range" },
    {
      t: "p",
      x: "The range is the set of outputs, so the safe way to find it is to let $y = f(x)$ and ask which values of $y$ allow a real $x$ to be solved for. Every step that divides or takes a root then produces a condition on $y$ instead of on $x$."
    },
    {
      t: "ex",
      title: "Example 1.3",
      lines: [
        "Find the range of $f(x) = \\dfrac{2x + 1}{x - 3}$.",
        "Write $y = \\dfrac{2x + 1}{x - 3}$ and solve for $x$: $yx - 3y = 2x + 1$, so $x(y - 2) = 3y + 1$ and $x = \\dfrac{3y + 1}{y - 2}$.",
        "This gives a real $x$ for every $y$ except $y = 2$, where the denominator vanishes.",
        "= $R_{f} = \\mathbb{R} \\setminus \\{2\\}$, which is also the horizontal asymptote of the graph."
      ]
    },
    {
      t: "p",
      x: "For the standard shapes the range is known without work: $y = x^{2}$ gives $[0, \\infty)$, $y = \\sqrt{x}$ gives $[0, \\infty)$, $y = e^{x}$ gives $(0, \\infty)$, $y = \\ln x$ gives $\\mathbb{R}$, and $y = \\sin x$ and $\\cos x$ give $[-1, 1]$."
    },
    { t: "h", x: "5) The types of functions the course uses" },
    {
      t: "table",
      head: ["Type", "Shape of the rule", "Domain", "Note"],
      rows: [
        ["Constant", "$f(x) = c$", "$\\mathbb{R}$", "A horizontal line"],
        ["Polynomial", "$a_{n}x^{n} + \\cdots + a_{0}$", "$\\mathbb{R}$", "Degree $n$ has at most $n$ roots"],
        ["Rational", "$\\dfrac{P(x)}{Q(x)}$", "$Q(x) \\neq 0$", "Vertical asymptotes where $Q$ vanishes"],
        ["Root", "$\\sqrt[n]{x}$", "$x \\geq 0$ for even $n$", "All of $\\mathbb{R}$ for odd $n$"],
        ["Absolute value", "$|x|$", "$\\mathbb{R}$", "$|x| = x$ for $x \\geq 0$, $-x$ for $x < 0$"],
        ["Greatest integer", "$\\lfloor x \\rfloor$", "$\\mathbb{R}$", "The largest integer $\\leq x$; a step graph"],
        ["Exponential", "$a^{x}$, $a > 0$", "$\\mathbb{R}$", "Range $(0, \\infty)$"],
        ["Logarithmic", "$\\log_{a} x$", "$x > 0$", "The inverse of the exponential"],
        ["Trigonometric", "$\\sin x$, $\\cos x$, $\\tan x$", "$\\mathbb{R}$ except the poles of $\\tan$", "$\\tan$ is undefined at $\\frac{\\pi}{2} + k\\pi$"]
      ]
    },
    {
      t: "p",
      x: "A piecewise function is written with a rule per interval. It is still one function: $f(x) = |x|$ is the same thing as $f(x) = x$ for $x \\geq 0$ and $f(x) = -x$ for $x < 0$. To evaluate one, first decide which interval the input falls in, then use only that rule."
    },
    {
      t: "ar",
      x: [
        "أنواع الدوال اللي بتيجي في الكورس: الثابتة، والدالة كثيرة الحدود، والكسرية (النسبية)، والجذرية، والمطلقة، والصحيحة العظمى، والأسية، واللوغاريتمية، والمثلثية.",
        "والدالة المعرفة بأكثر من قاعدة (Piecewise) هي دالة واحدة برضو، زي |x| اللي هي x لو x ≥ 0 و −x لو x < 0. ولما تحسب قيمتها، الأول شوف الرقم داخل في أنهي فترة وبعدين استخدم قاعدتها بس."
      ]
    },
    { t: "h", x: "6) Increasing, decreasing, and bounded" },
    {
      t: "p",
      x: "On an interval, $f$ is increasing when a bigger input always gives a bigger output, and decreasing when a bigger input gives a smaller one. On its own domain $y = x^{2}$ is decreasing on $(-\\infty, 0]$ and increasing on $[0, \\infty)$, and it is neither on $\\mathbb{R}$."
    },
    { t: "f", x: "$x_{1} < x_{2} \\implies f(x_{1}) < f(x_{2})$ (increasing) $\\qquad x_{1} < x_{2} \\implies f(x_{1}) > f(x_{2})$ (decreasing)" },
    {
      t: "p",
      x: "A function is bounded above when no output passes some ceiling, bounded below when none drops under a floor, and bounded when both hold. $y = \\sin x$ is bounded, $y = x^{2}$ is bounded below but not above, and $y = x^{3}$ is unbounded in both directions."
    },
    { t: "h", x: "7) Even and odd" },
    {
      t: "p",
      x: "Even means the graph is symmetric about the $y$-axis, odd means it is symmetric about the origin. The test is a substitution, and it is the fastest mark in the paper when it appears:"
    },
    { t: "f", x: "$f(-x) = f(x)$ even $\\qquad f(-x) = -f(x)$ odd" },
    {
      t: "p",
      x: "For example $\\cos(-x) = \\cos x$ so $\\cos$ is even, $\\sin(-x) = -\\sin x$ so $\\sin$ is odd, $x^{4} + 2$ is even, $x^{3} - x$ is odd, and $x^{2} + x$ is neither. Every polynomial with only even powers is even, and only odd powers is odd."
    },
    {
      t: "note",
      x: "A function that is neither even nor odd is the normal case, not the exception. Say so rather than forcing it into one of the two."
    },
    { t: "h", x: "8) One-to-one, and the inverse" },
    {
      t: "p",
      x: "A function is one-to-one when different inputs never share an output, which the horizontal line test shows on the graph. Only a one-to-one function has an inverse, and the inverse undoes it:"
    },
    { t: "f", x: "$y = f(x) \\iff x = f^{-1}(y) \\qquad D_{f^{-1}} = R_{f}, \\quad R_{f^{-1}} = D_{f}$" },
    {
      t: "ex",
      title: "Example 1.4",
      lines: [
        "Find the inverse of $f(x) = \\dfrac{3x - 1}{x + 2}$.",
        "Write $y = \\dfrac{3x - 1}{x + 2}$, then swap and solve: $x = \\dfrac{3y - 1}{y + 2}$.",
        "= $x(y + 2) = 3y - 1$, so $xy - 3y = -1 - 2x$, so $y(x - 3) = -(1 + 2x)$.",
        "= $f^{-1}(x) = \\dfrac{2x + 1}{3 - x}$, with domain $x \\neq 3$."
      ]
    },
    {
      t: "p",
      x: "The graph of $f^{-1}$ is the graph of $f$ reflected in the line $y = x$. That is why the domain and the range swap: the $x$ values of one are the $y$ values of the other."
    },
    { t: "h", x: "9) Composition of functions" },
    {
      t: "p",
      x: "Composition is applying one function to the output of another: $(f \\circ g)(x) = f(g(x))$. Order matters, and $f \\circ g$ is not $g \\circ f$ in general. The domain of $f \\circ g$ is the $x$ that are allowed into $g$ and whose output is then allowed into $f$."
    },
    {
      t: "ex",
      title: "Example 1.5",
      lines: [
        "With $f(x) = x^{2}$ and $g(x) = x - 3$, find $f \\circ g$ and $g \\circ f$.",
        "= $(f \\circ g)(x) = f(x - 3) = (x - 3)^{2} = x^{2} - 6x + 9$.",
        "= $(g \\circ f)(x) = g(x^{2}) = x^{2} - 3$.",
        "The two answers are different, which is the point of the example."
      ]
    },
    {
      t: "p",
      x: "Two useful facts follow straight from the definition: $f \\circ f^{-1} = f^{-1} \\circ f = x$, the identity, and a composition of increasing functions is increasing."
    },
    { t: "h", x: "10) The exponential and the logarithm" },
    {
      t: "p",
      x: "The exponential $a^{x}$ needs $a > 0$ and $a \\neq 1$; it is always positive, passes through $(0, 1)$, and is increasing when $a > 1$ and decreasing when $0 < a < 1$. Its inverse is the logarithm:"
    },
    { t: "f", x: "$y = a^{x} \\iff x = \\log_{a} y \\qquad a^{\\log_{a} x} = x, \\quad \\log_{a}(a^{x}) = x$" },
    {
      t: "p",
      x: "The three rules that do all the work in the limit questions are $\\log_{a}(xy) = \\log_{a}x + \\log_{a}y$, $\\log_{a}\\left(\\dfrac{x}{y}\\right) = \\log_{a}x - \\log_{a}y$ and $\\log_{a}(x^{n}) = n\\log_{a}x$. With $a = e$ the logarithm is written $\\ln$, and the change of base rule is $\\log_{a}x = \\dfrac{\\ln x}{\\ln a}$."
    },
    {
      t: "ar",
      x: [
        "الدالة الأسية a^x بتشترط a > 0 و a ≠ 1، وهي دايمًا موجبة وبتمر بالنقطة (0, 1). وعكسها اللوغاريتم: y = a^x معناها x = log_a y.",
        "والقواعد التلاتة اللي بتحل مسائل النهايات: لوغاريتم الضرب = مجموع اللوغاريتمين، ولوغاريتم القسمة = فرقهم، ولوغاريتم القوة = الأس في اللوغاريتم. ولو الأساس e بنكتب ln، وقاعدة تغيير الأساس: log_a x = ln x ÷ ln a."
      ]
    }
  ]
});
