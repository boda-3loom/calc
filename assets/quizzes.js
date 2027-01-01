window.QUIZZES = window.QUIZZES || {};
window.QUIZZES.ch1 = [
    {
      q: "The domain of $f(x) = \\dfrac{\\sqrt{x - 4}}{x - 7}$ is",
      o: ["$[4, \\infty)$", "$[4, 7) \\cup (7, \\infty)$", "$(4, 7) \\cup (7, \\infty)$", "$\\mathbb{R} \\setminus \\{7\\}$"],
      a: 1,
      e: "Two conditions. The root needs $x - 4 \\geq 0$, so $x \\geq 4$ and the 4 is included. The denominator needs $x \\neq 7$. Together: $[4, 7) \\cup (7, \\infty)$."
    },
    {
      q: "The domain of $f(x) = \\ln(x^{2} - 4)$ is",
      o: ["$(-\\infty, -2) \\cup (2, \\infty)$", "$[-2, 2]$", "$(2, \\infty)$", "$\\mathbb{R} \\setminus \\{\\pm 2\\}$"],
      a: 0,
      e: "The inside of a logarithm must be positive: $x^{2} - 4 > 0$, so $x^{2} > 4$, which holds outside $[-2, 2]$ and not inside it. The ends are open because at $x = \\pm 2$ the inside is zero."
    },
    {
      q: "Which of these functions is one-to-one on $\\mathbb{R}$?",
      o: ["$y = x^{2}$", "$y = |x|$", "$y = x^{3}$", "$y = x^{2} + 1$"],
      a: 2,
      e: "$y = x^{3}$ is strictly increasing, so different inputs always give different outputs. The other three fail the horizontal line test: $x^{2}$, $|x|$ and $x^{2}+1$ all take the same value at $x$ and $-x$."
    },
    {
      q: "If $f(x) = 2x + 1$ and $g(x) = x^{2}$, then $(f \\circ g)(2) = $",
      o: ["$9$", "$25$", "$5$", "$17$"],
      a: 0,
      e: "$(f \\circ g)(2) = f(g(2)) = f(4) = 2(4) + 1 = 9$. Working the other way, $(g \\circ f)(2) = g(5) = 25$, which is why the order matters."
    },
    {
      q: "The function $f(x) = x^{3} - x$ is",
      o: ["even", "odd", "neither even nor odd", "even and odd at the same time"],
      a: 1,
      e: "Substitute $-x$: $f(-x) = (-x)^{3} - (-x) = -x^{3} + x = -(x^{3} - x) = -f(x)$. That is the definition of odd, so the graph is symmetric about the origin."
    },
    {
      q: "The inverse of $f(x) = 5x - 2$ is",
      o: ["$\\dfrac{x + 2}{5}$", "$\\dfrac{x - 2}{5}$", "$5x + 2$", "$\\dfrac{1}{5x - 2}$"],
      a: 0,
      e: "Write $y = 5x - 2$, swap the letters and solve: $x = 5y - 2$, so $y = \\dfrac{x + 2}{5}$. Check: $f\\left(\\dfrac{x+2}{5}\\right) = 5 \\cdot \\dfrac{x+2}{5} - 2 = x$."
    },
    {
      q: "The range of $f(x) = \\dfrac{1}{x - 3}$ is",
      o: ["$\\mathbb{R}$", "$\\mathbb{R} \\setminus \\{3\\}$", "$\\mathbb{R} \\setminus \\{0\\}$", "$(0, \\infty)$"],
      a: 2,
      e: "The output can never be zero, because a fraction with numerator 1 is never 0, and every other value is reached. So the range is all the reals except 0. The value 3 is missing from the domain, not from the range."
    },
    {
      q: "The range of $f(x) = \\sqrt{x - 2}$ is",
      o: ["$[0, \\infty)$", "$[2, \\infty)$", "$(-\\infty, \\infty)$", "$(0, \\infty)$"],
      a: 0,
      e: "A square root is never negative, and every non-negative number is the root of something. So the range is $[0, \\infty)$, while the domain is $[2, \\infty)$. Do not mix the two up."
    },
    {
      q: "If $f(x) = x^{2} + 1$ with $x \\geq 0$, then $f^{-1}(x) = $",
      o: ["$\\sqrt{x - 1}$", "$\\sqrt{x} - 1$", "$\\pm\\sqrt{x - 1}$", "$x^{2} - 1$"],
      a: 0,
      e: "On $x \\geq 0$ the function is one-to-one, so it has an inverse. Write $y = x^{2} + 1$, so $x^{2} = y - 1$ and $x = \\sqrt{y - 1}$: the positive root, because $x \\geq 0$. Hence $f^{-1}(x) = \\sqrt{x - 1}$."
    },
    {
      q: "Which statement about $f(x) = \\sin x$ on $\\mathbb{R}$ is correct?",
      o: ["It is one-to-one", "It is even", "It is odd and bounded", "It is increasing on all of $\\mathbb{R}$"],
      a: 2,
      e: "$\\sin(-x) = -\\sin x$, so it is odd, and every value lies in $[-1, 1]$, so it is bounded. It is not one-to-one because it repeats every $2\\pi$, and it is not increasing everywhere because it falls on part of each period."
    }
  ];
