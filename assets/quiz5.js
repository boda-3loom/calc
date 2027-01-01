window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch5 = [
  {
    q: "$\\displaystyle\\int x^{3}\\,dx = $",
    o: ["$3x^{2} + C$", "$\\dfrac{x^{4}}{4} + C$", "$x^{4} + C$", "$\\dfrac{x^{3}}{3} + C$"],
    a: 1,
    e: "Power rule: raise the power by one and divide by the new power. $\\dfrac{x^{3+1}}{3 + 1} = \\dfrac{x^{4}}{4}$, plus the constant."
  },
  {
    q: "$\\displaystyle\\int \\left(3x^{2} + 2x\\right)dx = $",
    o: ["$x^{3} + x^{2} + C$", "$6x + 2 + C$", "$3x^{3} + 2x^{2} + C$", "$x^{3} + 2x + C$"],
    a: 0,
    e: "Integrate term by term: $3 \\cdot \\dfrac{x^{3}}{3} = x^{3}$ and $2 \\cdot \\dfrac{x^{2}}{2} = x^{2}$. So $x^{3} + x^{2} + C$."
  },
  {
    q: "$\\displaystyle\\int \\sin x\\,dx = $",
    o: ["$\\cos x + C$", "$-\\cos x + C$", "$-\\sin x + C$", "$\\sec^{2}x + C$"],
    a: 1,
    e: "The derivative of $-\\cos x$ is $\\sin x$, so the integral of $\\sin x$ is $-\\cos x + C$. The minus sign is the part that is usually lost."
  },
  {
    q: "$\\displaystyle\\int e^{2x}\\,dx = $",
    o: ["$e^{2x} + C$", "$2e^{2x} + C$", "$\\dfrac{e^{2x}}{2} + C$", "$\\dfrac{e^{2x}}{4} + C$"],
    a: 2,
    e: "Substitute $u = 2x$, so $du = 2\\,dx$ and $dx = \\dfrac{du}{2}$: the integral becomes $\\dfrac{1}{2}\\int e^{u}du = \\dfrac{e^{2x}}{2} + C$."
  },
  {
    q: "$\\displaystyle\\int \\dfrac{dx}{x} = $",
    o: ["$\\ln x + C$", "$\\ln|x| + C$", "$-\\dfrac{1}{x^{2}} + C$", "$\\dfrac{x^{2}}{2} + C$"],
    a: 1,
    e: "This is the one case the power rule cannot do. The answer is $\\ln|x| + C$, with the absolute value because $\\ln$ only accepts positive numbers and the integral is defined for negative $x$ too."
  },
  {
    q: "$\\displaystyle\\int 2x\\left(x^{2} + 1\\right)^{3}dx = $",
    o: ["$\\dfrac{\\left(x^{2} + 1\\right)^{4}}{4} + C$", "$\\dfrac{\\left(x^{2} + 1\\right)^{4}}{8} + C$", "$6\\left(x^{2} + 1\\right)^{2} + C$", "$\\left(x^{2} + 1\\right)^{4} + C$"],
    a: 0,
    e: "With $u = x^{2} + 1$, $du = 2x\\,dx$ is exactly what is in front, so the integral is $\\int u^{3}du = \\dfrac{u^{4}}{4} + C$."
  },
  {
    q: "$\\displaystyle\\int x\\,e^{x}\\,dx = $",
    o: ["$x e^{x} + C$", "$e^{x}(x - 1) + C$", "$e^{x}(x + 1) + C$", "$\\dfrac{x^{2}}{2}e^{x} + C$"],
    a: 1,
    e: "By parts with $u = x$, $dv = e^{x}dx$: $\\int x e^{x}dx = xe^{x} - \\int e^{x}dx = xe^{x} - e^{x} + C = e^{x}(x - 1) + C$."
  },
  {
    q: "$\\displaystyle\\int \\cos 3x\\,dx = $",
    o: ["$\\sin 3x + C$", "$\\dfrac{\\sin 3x}{3} + C$", "$3\\sin 3x + C$", "$-\\dfrac{\\sin 3x}{3} + C$"],
    a: 1,
    e: "Substitute $u = 3x$, $dx = \\dfrac{du}{3}$: the integral is $\\dfrac{1}{3}\\sin 3x + C$. Check by differentiating: $\\dfrac{1}{3} \\cdot 3\\cos 3x = \\cos 3x$."
  },
  {
    q: "$\\displaystyle\\int_{1}^{2} x\\,dx = $",
    o: ["$\\dfrac{3}{2}$", "$\\dfrac{1}{2}$", "$2$", "$\\dfrac{5}{2}$"],
    a: 0,
    e: "An antiderivative is $\\dfrac{x^{2}}{2}$, so the value is $\\dfrac{4}{2} - \\dfrac{1}{2} = \\dfrac{3}{2}$."
  },
  {
    q: "$\\displaystyle\\int \\sec^{2}x\\,dx = $",
    o: ["$\\tan x + C$", "$\\sec x\\tan x + C$", "$\\cot x + C$", "$\\ln|\\sec x| + C$"],
    a: 0,
    e: "The derivative of $\\tan x$ is $\\sec^{2}x$, so the integral of $\\sec^{2}x$ is $\\tan x + C$. The other three are derivatives or integrals of different functions."
  }
];
