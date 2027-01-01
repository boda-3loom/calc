window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch4 = [
  {
    q: "The derivative of $f(x) = x^{3} - 3x + 1$ is",
    o: ["$3x^{2} - 3$", "$3x^{2} + 1$", "$x^{2} - 3$", "$3x^{2} - 3x$"],
    a: 0,
    e: "Differentiate term by term: $(x^{3})' = 3x^{2}$, $(-3x)' = -3$, and the constant 1 gives 0. So $f'(x) = 3x^{2} - 3$."
  },
  {
    q: "The derivative of $y = \\sin 3x$ is",
    o: ["$\\cos 3x$", "$3\\cos 3x$", "$-3\\cos 3x$", "$-\\sin 3x$"],
    a: 1,
    e: "Chain rule: the outside is sine, whose derivative is cosine, and the inside $3x$ has derivative 3. So $y' = \\cos 3x \\cdot 3 = 3\\cos 3x$."
  },
  {
    q: "The derivative of $y = e^{x^{2}}$ is",
    o: ["$e^{x^{2}}$", "$2x\\,e^{x^{2}}$", "$x^{2}e^{x^{2}}$", "$2x\\,e^{2x}$"],
    a: 1,
    e: "The derivative of $e^{u}$ is $e^{u}u'$. With $u = x^{2}$ and $u' = 2x$, the answer is $2x\\,e^{x^{2}}$."
  },
  {
    q: "The derivative of $y = \\ln(x^{2} + 1)$ is",
    o: ["$\\dfrac{1}{x^{2} + 1}$", "$\\dfrac{2x}{x^{2} + 1}$", "$\\dfrac{2x}{(x^{2} + 1)^{2}}$", "$\\ln 2x$"],
    a: 1,
    e: "The derivative of $\\ln u$ is $\\dfrac{u'}{u}$. With $u = x^{2} + 1$ and $u' = 2x$, the answer is $\\dfrac{2x}{x^{2} + 1}$."
  },
  {
    q: "The derivative of $y = (x^{2} + 1)(x - 1)$ is",
    o: ["$3x^{2} - 2x + 1$", "$2x$", "$3x^{2} + 2x - 1$", "$x^{2} - 2x + 1$"],
    a: 0,
    e: "Product rule: $u'v + uv' = 2x(x - 1) + (x^{2} + 1)(1) = 2x^{2} - 2x + x^{2} + 1 = 3x^{2} - 2x + 1$. Expanding first and then differentiating gives the same."
  },
  {
    q: "The derivative of $y = \\dfrac{x^{2}}{x + 1}$ is",
    o: ["$\\dfrac{x^{2} + 2x}{(x + 1)^{2}}$", "$\\dfrac{2x}{1}$", "$\\dfrac{x^{2} - 2x}{(x + 1)^{2}}$", "$\\dfrac{2x}{(x + 1)^{2}}$"],
    a: 0,
    e: "Quotient rule: $\\dfrac{u'v - uv'}{v^{2}} = \\dfrac{2x(x + 1) - x^{2}(1)}{(x + 1)^{2}} = \\dfrac{2x^{2} + 2x - x^{2}}{(x + 1)^{2}} = \\dfrac{x^{2} + 2x}{(x + 1)^{2}}$."
  },
  {
    q: "The derivative of $y = \\tan x$ is",
    o: ["$\\sec x$", "$\\sec^{2}x$", "$-\\csc^{2}x$", "$\\cot x$"],
    a: 1,
    e: "$\\tan x = \\dfrac{\\sin x}{\\cos x}$, and the quotient rule gives $\\dfrac{\\cos^{2}x + \\sin^{2}x}{\\cos^{2}x} = \\dfrac{1}{\\cos^{2}x} = \\sec^{2}x$."
  },
  {
    q: "If $x^{2} + y^{2} = 25$, then $\\dfrac{dy}{dx}$ at the point $(3, 4)$ is",
    o: ["$-\\dfrac{3}{4}$", "$\\dfrac{3}{4}$", "$-\\dfrac{4}{3}$", "$\\dfrac{4}{3}$"],
    a: 0,
    e: "Differentiate implicitly: $2x + 2y\\dfrac{dy}{dx} = 0$, so $\\dfrac{dy}{dx} = -\\dfrac{x}{y} = -\\dfrac{3}{4}$ at $(3, 4)$."
  },
  {
    q: "For the curve $x = t^{2}$, $y = t^{3}$, the slope $\\dfrac{dy}{dx}$ is",
    o: ["$\\dfrac{3t}{2}$", "$\\dfrac{2t}{3t^{2}}$", "$\\dfrac{3}{2}t^{2}$", "$6t$"],
    a: 0,
    e: "$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt} = \\dfrac{3t^{2}}{2t} = \\dfrac{3t}{2}$."
  },
  {
    q: "If $y = x^{3}$, then $y'' = $",
    o: ["$3x^{2}$", "$6x$", "$6$", "$x^{3}$"],
    a: 1,
    e: "$y' = 3x^{2}$, then differentiate again: $y'' = 6x$. Differentiating a third time would give 6."
  }
];
