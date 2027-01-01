(window.EXAM = window.EXAM || []).push(
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{h \\to 0}(4x + 2h - 16)$.",
    o: ["$4x - 16$", "$4x$", "$2x - 16$", "$-16$"],
    a: 0,
    e: "The limit is taken as $h \\to 0$ with $x$ fixed, so the only term that changes is $2h$, which vanishes. What is left is $4x - 16$."
  },
  {
    ch: "calc",
    q: "The derivative of $f(x) = 15x^{100} - 3x^{12} + 5x - 46$ is",
    o: ["$1500x^{99} - 36x^{11} + 5$", "$15x^{99} - 3x^{11} + 5$", "$1500x^{100} - 36x^{12} + 5$", "$1500x^{99} - 36x^{11}$"],
    a: 0,
    e: "Power rule term by term: $100 \\times 15 = 1500$ with the power down to 99, $12 \\times 3 = 36$ with the power down to 11, the $5x$ gives 5, and the constant 46 gives 0."
  },
  {
    ch: "calc",
    q: "The derivative of $W(z) = \\dfrac{3z + 9}{2 - z}$ is",
    o: ["$\\dfrac{15}{(2 - z)^{2}}$", "$\\dfrac{3}{(2 - z)^{2}}$", "$\\dfrac{-15}{(2 - z)^{2}}$", "$\\dfrac{15}{2 - z}$"],
    a: 0,
    e: "Quotient rule: $\\dfrac{3(2 - z) - (3z + 9)(-1)}{(2 - z)^{2}} = \\dfrac{6 - 3z + 3z + 9}{(2 - z)^{2}} = \\dfrac{15}{(2 - z)^{2}}$."
  },
  {
    ch: "calc",
    q: "The derivative of $g(x) = 3\\sec x - 10\\cot x$ is",
    o: ["$3\\sec x\\tan x + 10\\csc^{2}x$", "$3\\sec x\\tan x - 10\\csc^{2}x$", "$3\\sec^{2}x + 10\\csc^{2}x$", "$3\\sec x\\tan x + 10\\cot^{2}x$"],
    a: 0,
    e: "$\\dfrac{d}{dx}\\sec x = \\sec x\\tan x$ and $\\dfrac{d}{dx}\\cot x = -\\csc^{2}x$, so the second term becomes $+10\\csc^{2}x$ because of the minus in the derivative and the minus in the coefficient."
  },
  {
    ch: "calc",
    q: "The derivative of $R(w) = 4^{w} - 5\\log_{9}w$ is",
    o: ["$4^{w}\\ln 4 - \\dfrac{5}{w\\ln 9}$", "$4^{w}\\ln 4 - \\dfrac{5}{w\\ln 4}$", "$4^{w} - \\dfrac{5}{w\\ln 9}$", "$w4^{w-1} - \\dfrac{5}{w\\ln 9}$"],
    a: 0,
    e: "$\\dfrac{d}{dw}a^{w} = a^{w}\\ln a$ and $\\dfrac{d}{dw}\\log_{a}w = \\dfrac{1}{w\\ln a}$. The power rule does not apply to a constant base, which is why $w4^{w-1}$ is wrong."
  },
  {
    ch: "calc",
    q: "The derivative of $y = \\dfrac{5e^{x}}{3e^{x} + 1}$ is",
    o: ["$\\dfrac{5e^{x}}{\\left(3e^{x} + 1\\right)^{2}}$", "$\\dfrac{15e^{2x}}{\\left(3e^{x} + 1\\right)^{2}}$", "$\\dfrac{5e^{x}}{3e^{x} + 1}$", "$\\dfrac{5}{3}$"],
    a: 0,
    e: "Quotient rule: $\\dfrac{5e^{x}\\left(3e^{x} + 1\\right) - 5e^{x} \\cdot 3e^{x}}{\\left(3e^{x} + 1\\right)^{2}}$, and the two $15e^{2x}$ terms cancel, leaving $\\dfrac{5e^{x}}{\\left(3e^{x} + 1\\right)^{2}}$."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int\\left(5x^{3} - 3x - 2\\right)dx = $",
    o: ["$\\dfrac{5x^{4}}{4} - \\dfrac{3x^{2}}{2} - 2x + C$", "$15x^{2} - 3 + C$", "$\\dfrac{5x^{4}}{4} - 3x^{2} - 2x + C$", "$5x^{4} - \\dfrac{3x^{2}}{2} - 2x + C$"],
    a: 0,
    e: "Integrate term by term: $\\dfrac{5x^{4}}{4}$, then $\\dfrac{3x^{2}}{2}$, then $2x$. Differentiating the answer gives back $5x^{3} - 3x - 2$."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int 5^{2x+3}\\,dx = $",
    o: ["$\\dfrac{5^{2x+3}}{2\\ln 5} + C$", "$\\dfrac{5^{2x+3}}{\\ln 5} + C$", "$5^{2x+3}\\ln 5 + C$", "$\\dfrac{5^{2x+4}}{2(2x + 4)} + C$"],
    a: 0,
    e: "With $u = 2x + 3$, $du = 2\\,dx$, so the integral is $\\dfrac{1}{2}\\displaystyle\\int 5^{u}du = \\dfrac{1}{2} \\cdot \\dfrac{5^{u}}{\\ln 5}$. Check by differentiating: $\\dfrac{1}{2\\ln 5} \\cdot 5^{2x+3} \\cdot 2\\ln 5 = 5^{2x+3}$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 0}\\dfrac{x - \\sin x}{\\pi x - \\sin(\\pi x)}$.",
    o: ["$\\dfrac{1}{\\pi^{3}}$", "$\\dfrac{1}{\\pi}$", "$\\dfrac{1}{\\pi^{2}}$", "$1$"],
    a: 0,
    e: "It is $\\frac{0}{0}$. Two applications of L'Hôpital bring it to $\\dfrac{\\sin x}{\\pi^{2}\\sin(\\pi x)}$, and then $\\dfrac{\\sin x}{x} \\to 1$ with $\\dfrac{\\pi x}{\\sin \\pi x} \\to 1$ leaves $\\dfrac{1}{\\pi^{2}} \\cdot \\dfrac{1}{\\pi} = \\dfrac{1}{\\pi^{3}}$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 0}\\dfrac{1}{x}\\ln\\left(\\dfrac{2x + 1}{5x + 1}\\right)$.",
    o: ["$-3$", "$-1$", "$3$", "$0$"],
    a: 0,
    e: "Write it as $\\dfrac{\\ln(2x + 1) - \\ln(5x + 1)}{x}$, which is $\\frac{0}{0}$, then apply L'Hôpital: $\\dfrac{2}{2x + 1} - \\dfrac{5}{5x + 1}$ at $x = 0$ is $2 - 5 = -3$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 0}\\left(\\dfrac{\\sin x}{x}\\right)^{\\frac{1}{x^{2}}}$.",
    o: ["$e^{-\\frac{1}{6}}$", "$e^{-\\frac{1}{2}}$", "$1$", "$e^{\\frac{1}{6}}$"],
    a: 0,
    e: "It is $1^{\\infty}$, so take the log: $\\dfrac{1}{x^{2}}\\ln\\dfrac{\\sin x}{x}$, and with $\\dfrac{\\sin x}{x} = 1 - \\dfrac{x^{2}}{6} + \\cdots$ the log is $-\\dfrac{1}{6}$. Exponentiating gives $e^{-\\frac{1}{6}}$."
  },
  {
    ch: "calc",
    q: "Find $\\lim\\limits_{x \\to 0}\\left(\\dfrac{1}{\\tan^{-1}x} - \\dfrac{1}{x}\\right)$.",
    o: ["$0$", "$1$", "$\\dfrac{1}{2}$", "It does not exist"],
    a: 0,
    e: "Combine: $\\dfrac{x - \\tan^{-1}x}{x\\tan^{-1}x}$. With $\\tan^{-1}x = x - \\dfrac{x^{3}}{3} + \\cdots$ the top is about $\\dfrac{x^{3}}{3}$ and the bottom about $x^{2}$, so the fraction behaves like $\\dfrac{x}{3}$, which goes to 0."
  },
  {
    ch: "calc",
    q: "If $y = x^{x}$, then $\\dfrac{dy}{dx} = $",
    o: ["$x^{x}(1 + \\ln x)$", "$x\\,x^{x-1}$", "$x^{x}\\ln x$", "$x^{x}$"],
    a: 0,
    e: "Take $\\ln$: $\\ln y = x\\ln x$, so $\\dfrac{y'}{y} = \\ln x + 1$ and $y' = x^{x}(1 + \\ln x)$. The power rule does not apply here because the exponent is not constant."
  },
  {
    ch: "calc",
    q: "The derivative of $f(t) = 4\\cos^{-1}t - 10\\tan^{-1}t$ is",
    o: ["$\\dfrac{-4}{\\sqrt{1 - t^{2}}} - \\dfrac{10}{1 + t^{2}}$", "$\\dfrac{4}{\\sqrt{1 - t^{2}}} - \\dfrac{10}{1 + t^{2}}$", "$\\dfrac{-4}{\\sqrt{1 - t^{2}}} - \\dfrac{10}{\\sqrt{1 + t^{2}}}$", "$\\dfrac{-4}{1 + t^{2}} - \\dfrac{10}{1 + t^{2}}$"],
    a: 0,
    e: "$\\dfrac{d}{dt}\\cos^{-1}t = \\dfrac{-1}{\\sqrt{1 - t^{2}}}$ and $\\dfrac{d}{dt}\\tan^{-1}t = \\dfrac{1}{1 + t^{2}}$. The coefficient 4 multiplies the first and the $-10$ multiplies the second."
  },
  {
    ch: "calc",
    q: "The derivative of $T(x) = \\tan^{-1}(2x)$ is",
    o: ["$\\dfrac{2}{1 + 4x^{2}}$", "$\\dfrac{1}{1 + 4x^{2}}$", "$\\dfrac{2}{1 + 2x^{2}}$", "$\\dfrac{1}{1 + 2x}$"],
    a: 0,
    e: "$\\dfrac{d}{dx}\\tan^{-1}u = \\dfrac{u'}{1 + u^{2}}$, and with $u = 2x$ the numerator is 2 and the denominator is $1 + 4x^{2}$."
  },
  {
    ch: "calc",
    q: "$\\displaystyle\\int(1 + \\csc x)^{2}\\,dx = $",
    o: ["$x - 2\\ln|\\csc x + \\cot x| - \\cot x + C$", "$x + 2\\ln|\\csc x + \\cot x| - \\cot x + C$", "$x - 2\\csc x - \\cot x + C$", "$\\dfrac{(1 + \\csc x)^{3}}{3} + C$"],
    a: 0,
    e: "Expand first: $1 + 2\\csc x + \\csc^{2}x$. Then $\\displaystyle\\int\\csc^{2}x\\,dx = -\\cot x$ and $\\displaystyle\\int\\csc x\\,dx = -\\ln|\\csc x + \\cot x|$, which gives $x - 2\\ln|\\csc x + \\cot x| - \\cot x + C$."
  }
);
