window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch2 = [
  {
    q: "Find $\\lim\\limits_{x \\to 3} \\dfrac{x^{2} - 9}{x - 3}$.",
    o: ["$0$", "$6$", "$3$", "It does not exist"],
    a: 1,
    e: "Substitution gives $\\frac{0}{0}$. Factor the top as $(x - 3)(x + 3)$, cancel the $(x - 3)$, and what is left is $x + 3$, which is 6 at $x = 3$."
  },
  {
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sin 7x}{x}$.",
    o: ["$1$", "$0$", "$7$", "$\\dfrac{1}{7}$"],
    a: 2,
    e: "Write it as $7 \\cdot \\dfrac{\\sin 7x}{7x}$. The standard limit $\\dfrac{\\sin u}{u} \\to 1$ applies with $u = 7x$, so the answer is 7."
  },
  {
    q: "Find $\\lim\\limits_{x \\to \\infty} \\dfrac{4x^{2} + 3x - 1}{2x^{2} - x + 5}$.",
    o: ["$2$", "$0$", "$\\infty$", "$4$"],
    a: 0,
    e: "The degrees are equal, so the limit is the ratio of the leading coefficients: $\\dfrac{4}{2} = 2$."
  },
  {
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{\\sqrt{x + 9} - 3}{x}$.",
    o: ["$\\dfrac{1}{3}$", "$\\dfrac{1}{6}$", "$6$", "It does not exist"],
    a: 1,
    e: "Multiply top and bottom by the conjugate $\\sqrt{x + 9} + 3$. The top becomes $(x + 9) - 9 = x$, the $x$ cancels, and the limit is $\\dfrac{1}{\\sqrt{x + 9} + 3} = \\dfrac{1}{6}$."
  },
  {
    q: "Find $\\lim\\limits_{x \\to \\infty} \\left(1 + \\dfrac{3}{x}\\right)^{x}$.",
    o: ["$1$", "$e$", "$e^{3}$", "$3e$"],
    a: 2,
    e: "This is the $1^{\\infty}$ form, and $\\lim\\limits_{x \\to \\infty}\\left(1 + \\dfrac{a}{x}\\right)^{x} = e^{a}$. Here $a = 3$, so the answer is $e^{3}$."
  },
  {
    q: "Find $\\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos x}{x^{2}}$.",
    o: ["$0$", "$1$", "$\\dfrac{1}{2}$", "It does not exist"],
    a: 2,
    e: "Multiply top and bottom by $1 + \\cos x$: the top becomes $1 - \\cos^{2}x = \\sin^{2}x$, so the expression is $\\dfrac{\\sin^{2}x}{x^{2}(1 + \\cos x)}$, which is $1 \\cdot \\dfrac{1}{1 + 1} = \\dfrac{1}{2}$."
  },
  {
    q: "Find $\\lim\\limits_{x \\to 3} \\dfrac{\\dfrac{1}{x} - \\dfrac{1}{3}}{x - 3}$.",
    o: ["$-\\dfrac{1}{9}$", "$\\dfrac{1}{9}$", "$0$", "$-\\dfrac{1}{3}$"],
    a: 0,
    e: "Multiply top and bottom by $3x$: the top becomes $3 - x = -(x - 3)$, so the expression is $\\dfrac{-1}{3x}$, which is $-\\dfrac{1}{9}$ at $x = 3$."
  },
  {
    q: "Find $\\lim\\limits_{x \\to 0} x^{2}\\sin\\dfrac{1}{x}$.",
    o: ["$0$", "$1$", "$\\infty$", "It does not exist"],
    a: 0,
    e: "The sine always lies between $-1$ and $1$, so the whole expression lies between $-x^{2}$ and $x^{2}$. Both ends go to 0, so by the sandwich theorem the limit is 0."
  },
  {
    q: "Find $\\lim\\limits_{x \\to 0^{+}} \\dfrac{|x|}{x}$.",
    o: ["$-1$", "$0$", "$1$", "It does not exist"],
    a: 2,
    e: "Approaching from the right means $x > 0$, so $|x| = x$ and the expression is exactly 1. From the left it would be $-1$, which is why the two-sided limit does not exist."
  },
  {
    q: "Find $\\lim\\limits_{x \\to \\infty} \\left(\\sqrt{x^{2} + x} - x\\right)$.",
    o: ["$0$", "$\\dfrac{1}{2}$", "$1$", "$\\infty$"],
    a: 1,
    e: "This is the $\\infty - \\infty$ form. Multiply by the conjugate: $\\dfrac{x^{2} + x - x^{2}}{\\sqrt{x^{2} + x} + x} = \\dfrac{x}{\\sqrt{x^{2} + x} + x}$. Divide top and bottom by $x$: $\\dfrac{1}{\\sqrt{1 + \\frac{1}{x}} + 1} \\to \\dfrac{1}{2}$."
  }
];
