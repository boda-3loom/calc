/* Written questions taken from his two question sheets, each answer computed
   and checked before it was written here. */
(function () {
  "use strict";
  var extra = {
    calc: [
      {
        q: "Differentiate $f(x) = 15x^{100} - 3x^{12} + 5x - 46$.",
        b: [
          { t: "p", x: "Differentiate term by term with the power rule, and remember the constant gives zero:" },
          { t: "f", x: "$f'(x) = 1500x^{99} - 36x^{11} + 5$" },
          { t: "p", x: "Check the coefficients: $100 \\times 15 = 1500$ and $12 \\times 3 = 36$, and the powers drop by one each time." }
        ]
      },
      {
        q: "Differentiate $W(z) = \\dfrac{3z + 9}{2 - z}$.",
        b: [
          { t: "p", x: "Quotient rule with $u = 3z + 9$ and $v = 2 - z$: $u' = 3$ and $v' = -1$." },
          { t: "f", x: "$W'(z) = \\dfrac{3(2 - z) - (3z + 9)(-1)}{(2 - z)^{2}} = \\dfrac{6 - 3z + 3z + 9}{(2 - z)^{2}} = \\dfrac{15}{(2 - z)^{2}}$" },
          { t: "p", x: "The $z$ terms cancel, which is a good sign: the answer is a pure constant over the squared denominator." }
        ]
      },
      {
        q: "Differentiate $g(x) = 3\\sec x - 10\\cot x$.",
        b: [
          { t: "p", x: "Use the two standard derivatives $\\dfrac{d}{dx}\\sec x = \\sec x\\tan x$ and $\\dfrac{d}{dx}\\cot x = -\\csc^{2}x$." },
          { t: "f", x: "$g'(x) = 3\\sec x\\tan x + 10\\csc^{2}x$" },
          { t: "p", x: "The second term is plus because the derivative of cotangent already carries a minus sign and the coefficient is $-10$." }
        ]
      },
      {
        q: "Differentiate $P(t) = \\dfrac{\\sin t}{3 - 2\\cos t}$.",
        b: [
          { t: "p", x: "Quotient rule with $u = \\sin t$ and $v = 3 - 2\\cos t$, so $u' = \\cos t$ and $v' = 2\\sin t$." },
          { t: "f", x: "$P'(t) = \\dfrac{\\cos t(3 - 2\\cos t) - \\sin t(2\\sin t)}{(3 - 2\\cos t)^{2}}$" },
          { t: "p", x: "Simplify the top using $\\sin^{2}t = 1 - \\cos^{2}t$:" },
          { t: "f", x: "$3\\cos t - 2\\cos^{2}t - 2\\sin^{2}t = 3\\cos t - 2$" },
          { t: "f", x: "$P'(t) = \\dfrac{3\\cos t - 2}{(3 - 2\\cos t)^{2}}$" }
        ]
      },
      {
        q: "Differentiate $R(w) = 4^{w} - 5\\log_{9}w$.",
        b: [
          { t: "p", x: "The derivative of $a^{w}$ is $a^{w}\\ln a$, and the derivative of $\\log_{a}w$ is $\\dfrac{1}{w\\ln a}$." },
          { t: "f", x: "$R'(w) = 4^{w}\\ln 4 - \\dfrac{5}{w\\ln 9}$" },
          { t: "p", x: "Both bases are constants, so both logarithms stay in the answer." }
        ]
      },
      {
        q: "Differentiate $y = \\dfrac{5e^{x}}{3e^{x} + 1}$.",
        b: [
          { t: "p", x: "Quotient rule with $u = 5e^{x}$ and $v = 3e^{x} + 1$, so $u' = 5e^{x}$ and $v' = 3e^{x}$." },
          { t: "f", x: "$y' = \\dfrac{5e^{x}\\left(3e^{x} + 1\\right) - 5e^{x} \\cdot 3e^{x}}{\\left(3e^{x} + 1\\right)^{2}} = \\dfrac{5e^{x}}{\\left(3e^{x} + 1\\right)^{2}}$" },
          { t: "p", x: "The $15e^{2x}$ terms cancel, which is what makes the answer so short." }
        ]
      },
      {
        q: "If $x^{3}y^{5} + 3x = 8y^{3} + 1$, find $\\dfrac{dy}{dx}$.",
        b: [
          { t: "p", x: "Differentiate implicitly, using the product rule on $x^{3}y^{5}$:" },
          { t: "f", x: "$3x^{2}y^{5} + 5x^{3}y^{4}\\dfrac{dy}{dx} + 3 = 24y^{2}\\dfrac{dy}{dx}$" },
          { t: "p", x: "Collect the $\\dfrac{dy}{dx}$ terms and divide:" },
          { t: "f", x: "$\\dfrac{dy}{dx} = \\dfrac{3x^{2}y^{5} + 3}{24y^{2} - 5x^{3}y^{4}}$" },
          { t: "p", x: "Check the coefficient of $y^{4}$: differentiating $y^{5}$ gives $5y^{4}$, times the $x^{3}$ in front, so $5x^{3}y^{4}$. Correct." }
        ]
      },
      {
        q: "Evaluate $\\displaystyle\\int\\left(5x^{3} - 3x - 2\\right)dx$.",
        b: [
          { t: "p", x: "Integrate term by term with the power rule:" },
          { t: "f", x: "$\\dfrac{5x^{4}}{4} - \\dfrac{3x^{2}}{2} - 2x + C$" },
          { t: "p", x: "Check by differentiating: $5x^{3} - 3x - 2$. Correct." }
        ]
      },
      {
        q: "Evaluate $\\lim\\limits_{h \\to 0}\\dfrac{1}{h}\\left(\\dfrac{t}{t + h + 1} - \\dfrac{t}{t + 1}\\right)$, where $t$ is a constant.",
        b: [
          { t: "p", x: "Combine the two fractions first:" },
          { t: "f", x: "$\\dfrac{t}{t + h + 1} - \\dfrac{t}{t + 1} = \\dfrac{t(t + 1) - t(t + h + 1)}{(t + h + 1)(t + 1)} = \\dfrac{-th}{(t + h + 1)(t + 1)}$" },
          { t: "p", x: "Now divide by $h$, which cancels it:" },
          { t: "f", x: "$\\dfrac{1}{h} \\cdot \\dfrac{-th}{(t + h + 1)(t + 1)} = \\dfrac{-t}{(t + h + 1)(t + 1)} \\to \\dfrac{-t}{(t + 1)^{2}}$" },
          { t: "p", x: "This is the derivative of $g(t) = \\dfrac{t}{t + 1}$ from the definition, and the quotient rule gives the same: $\\dfrac{(t+1) - t}{(t+1)^{2}} = \\dfrac{1}{(t+1)^{2}}$, so the limit with the minus sign is $-\\dfrac{1}{(t+1)^{2}}$ times $t$." }
        ]
      },
      {
        q: "Evaluate $\\lim\\limits_{x \\to 0}\\dfrac{x - \\sin x}{\\pi x - \\sin(\\pi x)}$.",
        b: [
          { t: "p", x: "Substitution gives $\\dfrac{0}{0}$, so L'Hôpital applies." },
          { t: "f", x: "$\\lim\\limits_{x \\to 0}\\dfrac{1 - \\cos x}{\\pi - \\pi\\cos(\\pi x)}$" },
          { t: "p", x: "Still $\\dfrac{0}{0}$, so apply it again:" },
          { t: "f", x: "$\\lim\\limits_{x \\to 0}\\dfrac{\\sin x}{\\pi^{2}\\sin(\\pi x)}$" },
          { t: "p", x: "Now use $\\dfrac{\\sin x}{x} \\to 1$ on both: the expression is $\\dfrac{1}{\\pi^{2}} \\cdot \\dfrac{\\sin x}{x} \\cdot \\dfrac{\\pi x}{\\sin(\\pi x)} \\to \\dfrac{1}{\\pi^{2}}$." },
          { t: "f", x: "$\\lim\\limits_{x \\to 0}\\dfrac{x - \\sin x}{\\pi x - \\sin(\\pi x)} = \\dfrac{1}{\\pi^{3}}$" }
        ]
      },
      {
        q: "Evaluate $\\lim\\limits_{x \\to 0}\\left(\\dfrac{1}{\\tan^{-1}x} - \\dfrac{1}{x}\\right)$.",
        b: [
          { t: "p", x: "This is the $\\infty - \\infty$ form, so combine it into one fraction:" },
          { t: "f", x: "$\\dfrac{x - \\tan^{-1}x}{x\\tan^{-1}x}$" },
          { t: "p", x: "Both the top and the bottom now go to zero. Apply L'Hôpital twice, or use the expansion $\\tan^{-1}x = x - \\dfrac{x^{3}}{3} + \\cdots$:" },
          { t: "f", x: "$x - \\tan^{-1}x \\approx \\dfrac{x^{3}}{3}, \\qquad x\\tan^{-1}x \\approx x^{2}$" },
          { t: "p", x: "So the fraction behaves like $\\dfrac{x^{3}/3}{x^{2}} = \\dfrac{x}{3}$, which goes to 0." },
          { t: "f", x: "$\\lim\\limits_{x \\to 0}\\left(\\dfrac{1}{\\tan^{-1}x} - \\dfrac{1}{x}\\right) = 0$" }
        ]
      },
      {
        q: "Evaluate $\\lim\\limits_{x \\to 0}\\dfrac{1}{x}\\ln\\left(\\dfrac{2x + 1}{5x + 1}\\right)$.",
        b: [
          { t: "p", x: "Rewrite the log of a quotient as a difference, so the expression is $\\dfrac{\\ln(2x + 1) - \\ln(5x + 1)}{x}$, which is $\\dfrac{0}{0}$." },
          { t: "p", x: "L'Hôpital:" },
          { t: "f", x: "$\\lim\\limits_{x \\to 0}\\left(\\dfrac{2}{2x + 1} - \\dfrac{5}{5x + 1}\\right) = 2 - 5 = -3$" },
          { t: "p", x: "A quicker check: $\\ln\\dfrac{1 + 2x}{1 + 5x} \\approx \\ln(1 - 3x) \\approx -3x$, so the quotient tends to $-3$. The same." }
        ]
      },
      {
        q: "Evaluate $\\lim\\limits_{x \\to 0}\\left(\\dfrac{\\sin x}{x}\\right)^{\\frac{1}{x^{2}}}$.",
        b: [
          { t: "p", x: "This is the $1^{\\infty}$ form, so take the logarithm. Let $L$ be the limit and $y = \\left(\\dfrac{\\sin x}{x}\\right)^{1/x^{2}}$." },
          { t: "f", x: "$\\ln y = \\dfrac{1}{x^{2}}\\ln\\dfrac{\\sin x}{x}$" },
          { t: "p", x: "Use $\\sin x = x - \\dfrac{x^{3}}{6} + \\cdots$, so $\\dfrac{\\sin x}{x} = 1 - \\dfrac{x^{2}}{6} + \\cdots$ and $\\ln\\left(1 - \\dfrac{x^{2}}{6}\\right) \\approx -\\dfrac{x^{2}}{6}$." },
          { t: "f", x: "$\\ln y \\approx \\dfrac{1}{x^{2}}\\left(-\\dfrac{x^{2}}{6}\\right) = -\\dfrac{1}{6} \\implies L = e^{-\\frac{1}{6}}$" },
          { t: "p", x: "The same answer comes from L'Hôpital applied to $\\dfrac{\\ln\\sin x - \\ln x}{x^{2}}$." }
        ]
      }
    ]
  };
  (window.WRITING.sections || []).forEach(function (sec) {
    if (extra[sec.id]) sec.questions = sec.questions.concat(extra[sec.id]);
  });
})();
