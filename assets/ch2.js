window.CONTENT.chapters.push({
  id: "ch2",
  num: "Lecture 2",
  title: "Limits",
  en: "Limits",
  summary: "What a limit is, why direct substitution is always the first move, the seven indeterminate forms, and the five methods that clear them: factoring, rationalising, common denominators, dividing by the highest power at infinity, and the standard trigonometric limits. Then the sandwich theorem, one-sided limits and infinite limits.",
  blocks: [
    { t: "h", x: "1) What a limit means" },
    {
      t: "p",
      x: "The limit of $f(x)$ as $x$ approaches $a$ is the number that $f(x)$ settles on as $x$ gets closer and closer to $a$ from both sides. We write $\\lim\\limits_{x \\to a} f(x) = L$. The value of $f$ at $a$ itself plays no part: the limit describes the behaviour near $a$, not at $a$."
    },
    {
      t: "p",
      x: "That is why a function can have a limit where it is not even defined. In $f(x) = \\dfrac{x^{2} - 1}{x - 1}$ the function has no value at $x = 1$, but for every other $x$ it equals $x + 1$, so as $x$ approaches 1 the values approach 2, and the limit is 2."
    },
    { t: "f", x: "$\\lim\\limits_{x \\to a} f(x) = L$" },
    {
      t: "ar",
      x: [
        "النهاية هي الرقم اللي بتقترب منه الدالة لما المتغير يقرب من قيمة معينة، ومالهاش علاقة بقيمة الدالة عند النقطة نفسها. ولهذا ممكن يكون للدالة نهاية في نقطة وهي غير معرفة فيها، زي (x² − 1) ÷ (x − 1) عند 1: الدالة مش موجودة عند 1 لكن النهاية 2."
      ]
    },
    { t: "h", x: "2) Direct substitution, and when it fails" },
    {
      t: "p",
      x: "The first thing to try is always substitution: put $x = a$ into the expression. If the result is a defined number, that number is the limit. Substitution only fails when it produces one of seven undefined shapes, the indeterminate forms, and each one has its own treatment."
    },
    {
      t: "table",
      head: ["Form", "Shape", "What it means", "First move"],
      rows: [
        ["1", "$\\dfrac{0}{0}$", "Top and bottom both vanish", "Factor or rationalise, then cancel"],
        ["2", "$\\dfrac{\\infty}{\\infty}$", "Both go to infinity", "Divide top and bottom by the highest power"],
        ["3", "$\\infty - \\infty$", "A difference of infinities", "Combine into one fraction, or rationalise"],
        ["4", "$0 \\times \\infty$", "A product", "Rewrite as a fraction so it becomes 0/0 or ∞/∞"],
        ["5", "$1^{\\infty}$", "Base to 1, power to infinity", "Take the logarithm, or use the $e$ limit"],
        ["6", "$\\infty^{0}$", "Infinite base to the power zero", "Take the logarithm"],
        ["7", "$0^{0}$", "Vanishing base to the power zero", "Take the logarithm"]
      ]
    },
    { t: "note", x: "A non-zero number divided by zero is not one of the seven: it is undefined, and the limit is infinite or does not exist. $\\frac{0}{0}$ is different because it can settle on any number, which is exactly why it needs work." },
    { t: "h", x: "3) Factoring (the 0/0 case)" },
    {
      t: "p",
      x: "When substitution gives $\\frac{0}{0}$ on a rational function, the factor that vanishes on the top also vanishes on the bottom, so factor both and cancel it. What remains agrees with the original everywhere except at $a$, and its value at $a$ is the limit."
    },
    {
      t: "ex",
      title: "Example 2.1",
      lines: [
        "Find $\\lim\\limits_{x \\to 2} \\dfrac{x^{2} + 2x - 8}{3x^{2} - 5x - 2}$.",
        "Substitution gives $\\frac{4 + 4 - 8}{12 - 10 - 2} = \\frac{0}{0}$, so $(x - 2)$ divides both.",
        "= $x^{2} + 2x - 8 = (x + 4)(x - 2)$ and $3x^{2} - 5x - 2 = (3x + 1)(x - 2)$.",
        "= $\\lim\\limits_{x \\to 2} \\dfrac{x + 4}{3x + 1} = \\dfrac{6}{7}$."
      ]
    },
    { t: "h", x: "4) Rationalising (roots)" },
    {
      t: "p",
      x: "When a square root is what makes the expression $\\frac{0}{0}$, multiply the top and the bottom by the conjugate. The conjugate turns a difference of roots into a difference of squares, the offending factor cancels, and the limit falls out."
    },
    {
      t: "ex",
      title: "Example 2.2",
      lines: [
        "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sqrt{x + 9} - 3}{x}$.",
        "Multiply above and below by $\\sqrt{x + 9} + 3$:",
        "= $\\dfrac{(x + 9) - 9}{x\\left(\\sqrt{x + 9} + 3\\right)} = \\dfrac{x}{x\\left(\\sqrt{x + 9} + 3\\right)} = \\dfrac{1}{\\sqrt{x + 9} + 3}$.",
        "= at $x = 0$ this is $\\dfrac{1}{3 + 3} = \\dfrac{1}{6}$."
      ]
    },
    { t: "h", x: "5) Complex fractions" },
    {
      t: "p",
      x: "A fraction inside a fraction gives $\\frac{0}{0}$ in a form that factoring cannot touch. Multiply the top and the bottom by the common denominator of the small fractions, and the expression turns into a polynomial you can cancel."
    },
    {
      t: "ex",
      title: "Example 2.3",
      lines: [
        "Find $\\lim\\limits_{x \\to 3} \\dfrac{\\dfrac{1}{x} - \\dfrac{1}{3}}{x - 3}$.",
        "Multiply top and bottom by $3x$: $\\dfrac{3 - x}{3x(x - 3)}$.",
        "Since $3 - x = -(x - 3)$, cancel: $\\dfrac{-1}{3x}$.",
        "= at $x = 3$ the limit is $-\\dfrac{1}{9}$."
      ]
    },
    {
      t: "ar",
      x: [
        "لو التعويض طلع صفر على صفر في دالة كسرية، فالطريقة هي التحليل والاختصار. ولو السبب جذر، نضرب في المرافق (Conjugate) عشان يتحول لفرق مربعين ويختصر. ولو في كسر جوه كسر، نضرب البسط والمقام في المقام المشترك.",
        "وفي كل الحالات الهدف واحد: نشيل العامل اللي بيسوّي صفر، وبعدها التعويض بيشتغل عادي."
      ]
    },
    { t: "h", x: "6) Limits at infinity" },
    {
      t: "p",
      x: "At infinity the method is to divide the top and the bottom by the highest power of $x$ in the denominator, then use $\\lim\\limits_{x \\to \\infty} \\dfrac{c}{x^{n}} = 0$. The answer then depends only on the degrees:"
    },
    {
      t: "table",
      head: ["Degrees", "Limit of $\\dfrac{P(x)}{Q(x)}$", "Example"],
      rows: [
        ["Top smaller", "$0$", "$\\lim\\limits_{x \\to \\infty}\\dfrac{3x + 1}{x^{2} - 4} = 0$"],
        ["Equal", "Ratio of the leading coefficients", "$\\lim\\limits_{x \\to \\infty}\\dfrac{4x^{2} + 3x}{2x^{2} - x} = 2$"],
        ["Top larger", "$\\pm\\infty$", "$\\lim\\limits_{x \\to \\infty}\\dfrac{x^{3}}{x + 1} = \\infty$"]
      ]
    },
    {
      t: "p",
      x: "For a difference of roots at infinity, rationalise first: $\\lim\\limits_{x \\to \\infty}\\left(\\sqrt{x^{2} + x} - x\\right)$ is the $\\infty - \\infty$ form, and multiplying by the conjugate gives $\\dfrac{x}{\\sqrt{x^{2} + x} + x}$, which tends to $\\dfrac{1}{2}$."
    },
    { t: "h", x: "7) The trigonometric limits" },
    {
      t: "p",
      x: "Two limits carry every trigonometric question in the course. Everything else is those two with a substitution:"
    },
    { t: "f", x: "$\\lim\\limits_{x \\to 0}\\dfrac{\\sin x}{x} = 1 \\qquad \\lim\\limits_{x \\to 0}\\dfrac{1 - \\cos x}{x} = 0 \\qquad \\lim\\limits_{x \\to 0}\\dfrac{1 - \\cos x}{x^{2}} = \\dfrac{1}{2}$" },
    {
      t: "ex",
      title: "Example 2.4",
      lines: [
        "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sin 5x}{\\sin 3x}$.",
        "Divide the top and the bottom by $x$: $\\dfrac{\\sin 5x}{x} \\div \\dfrac{\\sin 3x}{x}$.",
        "Each part is the standard limit with a factor: $5 \\cdot \\dfrac{\\sin 5x}{5x} \\to 5$, and $3 \\cdot \\dfrac{\\sin 3x}{3x} \\to 3$.",
        "= the limit is $\\dfrac{5}{3}$."
      ]
    },
    { t: "h", x: "8) The $e$ limits" },
    { t: "f", x: "$\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{1}{x}\\right)^{x} = e \\qquad \\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{a}{x}\\right)^{x} = e^{a} \\qquad \\lim\\limits_{x \\to 0}(1 + ax)^{\\frac{1}{x}} = e^{a}$" },
    {
      t: "p",
      x: "Two more follow from the same idea and are used constantly: $\\lim\\limits_{x \\to 0}\\dfrac{e^{x} - 1}{x} = 1$ and $\\lim\\limits_{x \\to 0}\\dfrac{\\ln(1 + x)}{x} = 1$."
    },
    {
      t: "ar",
      x: [
        "في النهايات عند مالانهاية: اقسم البسط والمقام على أعلى أس في المقام. ولو الدرجتين متساويتين الناتج نسبة المعاملين، ولو البسط أصغر الناتج صفر، ولو أكبر الناتج مالانهاية.",
        "والنهايات المثلثية ترجع كلها لـ sin x ÷ x = 1، والنهايات الأسية ترجع لـ (1 + 1/x)^x = e. وأي صورة 1^∞ بتتحل باللوغاريتم أو بقاعدة e."
      ]
    },
    { t: "h", x: "9) L'Hôpital's rule" },
    {
      t: "p",
      x: "When substitution gives $\\dfrac{0}{0}$ or $\\dfrac{\\infty}{\\infty}$, the limit of the quotient equals the limit of the quotient of the derivatives. This is L'Hôpital's rule, and it is often faster than any algebra:"
    },
    { t: "f", x: "$\\lim\\limits_{x \\to a}\\dfrac{f(x)}{g(x)} = \\lim\\limits_{x \\to a}\\dfrac{f'(x)}{g'(x)}$" },
    {
      t: "p",
      x: "It applies to those two forms only. If the first application still gives $\\dfrac{0}{0}$, apply it again, as many times as needed, as long as the derivatives keep existing and the denominator's derivative stays non-zero near $a$."
    },
    {
      t: "table",
      head: ["Form", "What to do before L'Hôpital"],
      rows: [
        ["$\\dfrac{0}{0}$ or $\\dfrac{\\infty}{\\infty}$", "Apply it directly"],
        ["$0 \\times \\infty$", "Rewrite the product as a quotient"],
        ["$\\infty - \\infty$", "Combine into one fraction, or rationalise"],
        ["$1^{\\infty}$, $0^{0}$, $\\infty^{0}$", "Take $\\ln$, find the limit of the log, then exponentiate"]
      ]
    },
    {
      t: "ex",
      title: "Example 2.5",
      lines: [
        "Find $\\lim\\limits_{x \\to 0}\\dfrac{\\sin x - x}{x^{3}}$.",
        "Substitution gives $\\frac{0}{0}$. First application: $\\dfrac{\\cos x - 1}{3x^{2}}$, still $\\frac{0}{0}$.",
        "Second: $\\dfrac{-\\sin x}{6x}$, still $\\frac{0}{0}$. Third: $\\dfrac{-\\cos x}{6}$.",
        "= $-\\dfrac{1}{6}$."
      ]
    },
    {
      t: "ex",
      title: "Example 2.6",
      lines: [
        "Find $\\lim\\limits_{x \\to 0^{+}} x\\ln x$.",
        "This is $0 \\times \\infty$. Rewrite it as $\\dfrac{\\ln x}{1/x}$, which is $\\dfrac{\\infty}{\\infty}$.",
        "L'Hôpital: $\\dfrac{1/x}{-1/x^{2}} = -x$, which goes to 0.",
        "= the limit is 0."
      ]
    },
    {
      t: "ex",
      title: "Example 2.7",
      lines: [
        "Find $\\lim\\limits_{x \\to 0}\\left(\\dfrac{1}{x} - \\dfrac{1}{\\sin x}\\right)$.",
        "This is $\\infty - \\infty$, so combine: $\\dfrac{\\sin x - x}{x\\sin x}$, which is $\\dfrac{0}{0}$.",
        "L'Hôpital twice gives $\\dfrac{-\\sin x}{2\\cos x - x\\sin x}$, which is 0 at $x = 0$.",
        "= the limit is 0."
      ]
    },
    {
      t: "note",
      x: "L'Hôpital is a shortcut, not a replacement for the algebra. If the derivative of the top or the bottom gets worse rather than simpler, go back to factoring or rationalising."
    },
    {
      t: "ar",
      x: [
        "قاعدة لوبيتال: لو التعويض طلع صفر على صفر أو مالانهاية على مالانهاية، فالنهاية بتساوي نهاية مشتقة البسط على مشتقة المقام. ولو فضلت صفر على صفر نطبقها تاني.",
        "وهي للحالتين دول بس. وأي صورة تانية لازم تتحول الأول: الضرب نحوّله كسر، والطرح نحوّله كسر واحد، والصورة 1^∞ أو 0^0 أو ∞^0 بناخد لوغاريتم الأول وبعدين نرجّع الأس."
      ]
    },
    { t: "h", x: "10) The sandwich theorem" },
    {
      t: "p",
      x: "When a function is trapped between two others that share the same limit at $a$, it has that limit too. This is how $\\lim\\limits_{x \\to 0} x^{2}\\sin\\dfrac{1}{x} = 0$ is done: the sine is between $-1$ and $1$, so the whole thing is between $-x^{2}$ and $x^{2}$, and both ends go to 0."
    },
    { t: "f", x: "$g(x) \\leq f(x) \\leq h(x)$ and $\\lim\\limits_{x \\to a} g = \\lim\\limits_{x \\to a} h = L \\implies \\lim\\limits_{x \\to a} f = L$" },
    { t: "h", x: "11) One-sided limits, and when the limit does not exist" },
    {
      t: "p",
      x: "The limit exists only when the two sides agree. Writing $x \\to a^{-}$ for from the left and $x \\to a^{+}$ for from the right:"
    },
    { t: "f", x: "$\\lim\\limits_{x \\to a} f(x) = L \\iff \\lim\\limits_{x \\to a^{-}} f(x) = \\lim\\limits_{x \\to a^{+}} f(x) = L$" },
    {
      t: "p",
      x: "So $\\dfrac{|x|}{x}$ at zero has limit $1$ from the right and $-1$ from the left, and its two-sided limit does not exist. A denominator that vanishes gives $+\\infty$ on one side and $-\\infty$ on the other in $\\dfrac{1}{x}$, so again no two-sided limit, but the line $x = 0$ is a vertical asymptote."
    },
    {
      t: "note",
      x: "Before any algebra, substitute and name the form out loud. The form decides the method, and writing it down earns marks even when the algebra goes wrong."
    }
  ]
});
