window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch3 = [
  {
    q: "Which of these is NOT one of the conditions for $f$ to be continuous at $x = a$?",
    o: ["$f(a)$ is defined", "$\\lim\\limits_{x \\to a} f(x)$ exists", "$\\lim\\limits_{x \\to a} f(x) = f(a)$", "$f$ is differentiable at $a$"],
    a: 3,
    e: "Continuity needs the value, the limit, and the two being equal. Differentiability is stronger than continuity and is not required: $|x|$ is continuous at 0 and has no derivative there."
  },
  {
    q: "The function $f(x) = \\dfrac{x^{2} - 4}{x - 2}$ has at $x = 2$",
    o: ["a jump discontinuity", "a removable discontinuity", "an infinite discontinuity", "no discontinuity"],
    a: 1,
    e: "The function is undefined at 2, but $\\dfrac{x^{2}-4}{x-2} = x + 2$, so the limit is 4. A missing point with a finite limit is removable: define $f(2) = 4$ and it becomes continuous."
  },
  {
    q: "For which value of $k$ is $f(x) = x + 2$ ($x \\leq 1$) and $f(x) = kx$ ($x > 1$) continuous at $x = 1$?",
    o: ["$k = 1$", "$k = 2$", "$k = 3$", "$k = 4$"],
    a: 2,
    e: "From the left the value is $1 + 2 = 3$. From the right the limit is $k$. Continuity needs them equal, so $k = 3$."
  },
  {
    q: "The function $f(x) = |x|$ at $x = 0$ is",
    o: ["continuous and differentiable", "continuous but not differentiable", "differentiable but not continuous", "neither"],
    a: 1,
    e: "The limit from both sides is 0 and equals $f(0)$, so it is continuous. But the slope is $-1$ on the left and $1$ on the right, so the derivative at 0 does not exist."
  },
  {
    q: "The function $f(x) = \\dfrac{1}{x - 3}$ has at $x = 3$",
    o: ["a removable discontinuity", "a jump discontinuity", "an infinite discontinuity", "a continuous point"],
    a: 2,
    e: "The denominator vanishes at 3 and the function is undefined. As $x \\to 3^{+}$ the values go to $+\\infty$ and from the left to $-\\infty$, so the line $x = 3$ is a vertical asymptote: an infinite discontinuity."
  },
  {
    q: "The function $f(x) = \\dfrac{\\sin x}{x}$ becomes continuous at $x = 0$ if we define $f(0) = $",
    o: ["$0$", "$1$", "$\\dfrac{1}{2}$", "$\\infty$"],
    a: 1,
    e: "The standard limit $\\lim\\limits_{x \\to 0}\\dfrac{\\sin x}{x} = 1$, so setting the value equal to the limit fills the hole and makes the function continuous."
  },
  {
    q: "On which interval is $f(x) = \\sqrt{x - 3}$ continuous?",
    o: ["$[3, \\infty)$", "$(-\\infty, 3]$", "$\\mathbb{R}$", "$(3, \\infty)$ only"],
    a: 0,
    e: "The function is defined for $x \\geq 3$, and at $x = 3$ it is continuous from the right because $\\lim\\limits_{x \\to 3^{+}}\\sqrt{x - 3} = 0 = f(3)$. So it is continuous on the closed interval $[3, \\infty)$."
  },
  {
    q: "If $f$ is continuous on $[0, 1]$ with $f(0) = -2$ and $f(1) = 5$, then",
    o: ["$f$ has no root in $(0, 1)$", "$f$ has at least one root in $(0, 1)$", "$f$ has exactly one root in $(0, 1)$", "nothing can be said"],
    a: 1,
    e: "The values at the ends have opposite signs, so by the intermediate value theorem $f$ takes the value 0 somewhere between them. At least one root: the theorem does not promise exactly one."
  },
  {
    q: "The function $f(x) = \\dfrac{x + 1}{x^{2} - 1}$ is discontinuous at",
    o: ["$x = -1$ only", "$x = 1$ only", "$x = \\pm 1$", "no point"],
    a: 2,
    e: "The denominator vanishes when $x^{2} = 1$, that is at $x = 1$ and $x = -1$. Both are outside the domain, so the function is discontinuous at both."
  },
  {
    q: "Which statement is true?",
    o: ["Every continuous function is differentiable", "Every differentiable function is continuous", "A function can be differentiable without being continuous", "Continuity and differentiability are the same thing"],
    a: 1,
    e: "Differentiability is the stronger property: a derivative at a point forces the graph to be unbroken there. The converse fails, and $|x|$ at 0 is the counterexample."
  }
];
