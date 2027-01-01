window.FINALQS = {
  meta: {
    title: "Midterm Questions",
    ar: "أسئلة الميدتيرم بترتيبها زي ما هي في الورقة، وكل سؤال بيتصحح أول ما تجاوبه ويوريك الإجابة الصح والتفسير لو غلط.",
    lede: "The calculus midterm paper, question for question, with the answer the model answer marks and the working that shows why. Answer any question and it marks itself at once: green if you are right, red if you are wrong, and the reason appears underneath either way.",
    note: "Every answer here was worked out and checked, not copied. The paper marks the same option on all fifteen."
  },
  parts: [
    {
      id: "mid2023",
      kicker: "Calculus midterm",
      title: "Calculus midterm — Dr. Shaimaa",
      sub: "Fifteen multiple choice questions, one and two marks each, with the model answer marked on the paper. Questions 1 to 8 are on functions, limits, continuity and differentiation; 9 to 15 on parametric curves, implicit differentiation, the inverse trigonometric and hyperbolic functions, and integration.",
      note: "A few of these use the hyperbolic functions and the inverse trigonometric functions. The explanation under each question gives the rule it needs, so nothing is assumed.",
      qs: [
        {
          n: "1",
          k: "A",
          q: "The domain of the function $f(x) = \\sqrt{1 - x}\\,\\ln x$ is",
          o: ["$(0, 1]$", "$[0, 1]$", "$(-\\infty, 1)$", "$(0, \\infty)$"],
          e: "Two conditions. The root needs $1 - x \\geq 0$, so $x \\leq 1$. The logarithm needs $x > 0$. Together: $0 < x \\leq 1$, that is $(0, 1]$."
        },
        {
          n: "2",
          k: "B",
          q: "If $f(x) = x + 1$ and $g(x) = x^{2}$, then $(f \\circ g)(1) = $",
          o: ["$1$", "$2$", "$0$", "$3$"],
          e: "$(f \\circ g)(1) = f(g(1)) = f(1) = 2$. Working the other way, $(g \\circ f)(1) = g(2) = 4$, which is why the order matters."
        },
        {
          n: "3",
          k: "C",
          q: "Which of the following statements is true?",
          o: [
            "If $f$ is continuous at $x = a$ then it is differentiable at $x = a$.",
            "If $\\lim\\limits_{x \\to a} f(x)$ exists, then $f$ is differentiable at $x = a$.",
            "If $f$ is differentiable at $x = a$, then $\\lim\\limits_{x \\to a} f(x) = f(a)$.",
            "If $\\lim\\limits_{x \\to a} f(x)$ exists, then $f$ is continuous at $x = a$."
          ],
          e: "Differentiable implies continuous, and continuous at $a$ means exactly that the limit exists and equals $f(a)$. The other three reverse the implication or leave out the value of $f$ at $a$: $|x|$ at 0 is continuous and not differentiable, and a function with a hole has a limit but no continuity."
        },
        {
          n: "4",
          k: "B",
          q: "The horizontal asymptotes of the graph of $f(x) = \\dfrac{\\sqrt{2x^{2} + 1}}{3x - 5}$ are",
          o: ["$y = \\pm\\dfrac{5}{3}$", "$y = \\pm\\dfrac{\\sqrt{2}}{3}$", "$y = \\pm\\dfrac{3}{5}$", "$y = \\pm\\dfrac{\\sqrt{3}}{2}$"],
          e: "Divide top and bottom by $x$. The top becomes $\\sqrt{2 + \\frac{1}{x^{2}}}$, which tends to $\\sqrt{2}$, and the bottom tends to 3. For $x \\to -\\infty$ the sign flips, so the two horizontal asymptotes are $y = \\pm\\dfrac{\\sqrt{2}}{3}$."
        },
        {
          n: "5",
          k: "A",
          q: "Let $f(x) = x^{2} - 4x - 5$ with $x > 2$. The value of $\\dfrac{df^{-1}}{dx}$ at the point $x = 7 = f(6)$ is",
          o: ["$1/8$", "$1/7$", "$1/2$", "$1/6$"],
          e: "The rule is $\\left(f^{-1}\\right)'(f(a)) = \\dfrac{1}{f'(a)}$. Here $f(6) = 36 - 24 - 5 = 7$, and $f'(x) = 2x - 4$, so $f'(6) = 8$. The answer is $\\dfrac{1}{8}$."
        },
        {
          n: "6",
          k: "D",
          q: "If $y = (\\operatorname{sech} x)^{\\pi - x}$, then $\\dfrac{dy}{dx} = $",
          o: [
            "$-(\\pi - x)(\\operatorname{sech} x)^{\\pi - x - 1}\\tanh x$",
            "$(\\operatorname{sech} x)^{\\pi - x}\\left[-\\ln(\\operatorname{sech} x) + \\dfrac{\\pi - x}{\\tanh x}\\right]$",
            "$(\\operatorname{sech} x)^{\\pi - x}\\left[\\ln(\\operatorname{sech} x) - (\\pi - x)\\operatorname{sech}^{2}x\\right]$",
            "$(\\operatorname{sech} x)^{\\pi - x}\\left[-\\ln(\\operatorname{sech} x) - (\\pi - x)\\tanh x\\right]$"
          ],
          e: "The variable is in the exponent, so take $\\ln$ first: $\\ln y = (\\pi - x)\\ln(\\operatorname{sech} x)$. Differentiate both sides: $\\dfrac{y'}{y} = -\\ln(\\operatorname{sech} x) + (\\pi - x)\\dfrac{-\\operatorname{sech} x\\tanh x}{\\operatorname{sech} x}$, using $\\dfrac{d}{dx}\\operatorname{sech} x = -\\operatorname{sech} x\\tanh x$. Multiply by $y$ and the last option follows."
        },
        {
          n: "7",
          k: "B",
          q: "For what value of the constant $c$ is the function $g$ continuous on $(-\\infty, \\infty)$? $g(x) = cx^{2} + 2x$ for $x < 2$, and $g(x) = 2x + 4$ for $x \\geq 2$.",
          o: ["$2$", "$1$", "$4$", "$0$"],
          e: "The only place it can break is $x = 2$, so the two pieces must agree there. From the right: $2(2) + 4 = 8$. From the left: $4c + 4$. Setting $4c + 4 = 8$ gives $c = 1$."
        },
        {
          n: "8",
          k: "C",
          q: "The slope of the curve $y^{3}\\cosh x - 2y - 4x = \\sec(xy)$ at the point $(0, -1)$ is",
          o: ["$2$", "$3$", "$4$", "$0$"],
          e: "Differentiate implicitly: $3y^{2}y'\\cosh x + y^{3}\\sinh x - 2y' - 4 = \\sec(xy)\\tan(xy)\\,(y + xy')$. At $(0, -1)$ the right side carries $\\tan(0) = 0$, and $\\cosh 0 = 1$, $\\sinh 0 = 0$. What is left is $3y' - 2y' - 4 = 0$, so $y' = 4$."
        },
        {
          n: "9",
          k: "C",
          q: "A curve $C$ is defined by the parametric equations $x = e^{\\sqrt{t}}$, $y = t - \\ln t^{2}$. Then $\\dfrac{dy}{dx} = $",
          o: [
            "$\\dfrac{\\sqrt{t}\\left(t - \\ln t^{2}\\right)}{e^{\\sqrt{t}}}$",
            "$\\dfrac{2t - 4}{te^{\\sqrt{t}}}$",
            "$\\dfrac{2\\sqrt{t}\\,(t - 2)}{te^{\\sqrt{t}}}$",
            "$\\dfrac{1 - t}{\\sqrt{t}e^{\\sqrt{t}}}$"
          ],
          e: "$\\dfrac{dy}{dt} = 1 - \\dfrac{2}{t}$ and $\\dfrac{dx}{dt} = e^{\\sqrt{t}} \\cdot \\dfrac{1}{2\\sqrt{t}}$. Dividing: $\\dfrac{dy}{dx} = \\dfrac{1 - \\frac{2}{t}}{\\frac{e^{\\sqrt{t}}}{2\\sqrt{t}}} = \\dfrac{2\\sqrt{t}\\,(t - 2)}{t\\,e^{\\sqrt{t}}}$."
        },
        {
          n: "10",
          k: "B",
          q: "In question 9, the equation of the tangent line to the curve $C$ at the point corresponding to $t = 1$ is",
          o: ["$2x + y = 2e$", "$2x + ey = 3e$", "$2x - ey = 2e$", "$2x - y = 3e$"],
          e: "At $t = 1$: $x = e$ and $y = 1 - \\ln 1 = 1$, so the point is $(e, 1)$. The slope is $\\dfrac{2\\sqrt{1}(1 - 2)}{1 \\cdot e} = -\\dfrac{2}{e}$. Point-slope: $y - 1 = -\\dfrac{2}{e}(x - e)$, which multiplies to $ey - e = -2x + 2e$, that is $2x + ey = 3e$."
        },
        {
          n: "11",
          k: "C",
          q: "If $y = x\\tanh^{-1}(2x) + \\log_{5}\\left(\\dfrac{1 - 4x^{2}}{e^{\\sin^{-1}x}}\\right)$, then $\\dfrac{dy}{dx} = $",
          o: [
            "$\\tanh^{-1}(2x) + \\dfrac{1}{\\ln 5}\\left(\\dfrac{2x - 40}{1 + 4x^{2}}\\right) + \\dfrac{1}{\\ln 5}\\left(\\dfrac{1}{\\sqrt{1 - x^{2}}}\\right)$",
            "$\\tanh^{-1}(2x) + \\dfrac{1}{\\ln 5}\\left(\\dfrac{x}{\\sqrt{1 - 4x^{2}}}\\right) + \\dfrac{e^{\\sin^{-1}x}}{\\sqrt{1 + x^{2}}}$",
            "$\\tanh^{-1}(2x) + \\dfrac{x}{\\ln 5}\\left(\\dfrac{2\\ln 5 - 8}{1 - 4x^{2}}\\right) - \\dfrac{1}{\\ln 5}\\left(\\dfrac{1}{\\sqrt{1 - x^{2}}}\\right)$",
            "$\\tanh^{-1}(2x) + \\dfrac{2x^{3}\\sin^{-1}x - 1}{1 - 4x^{2}}$"
          ],
          e: "Product rule on the first term gives $\\tanh^{-1}(2x) + x \\cdot \\dfrac{2}{1 - 4x^{2}}$. The logarithm is $\\dfrac{1}{\\ln 5}\\left[\\ln(1 - 4x^{2}) - \\sin^{-1}x\\right]$, whose derivative is $\\dfrac{1}{\\ln 5}\\left[\\dfrac{-8x}{1 - 4x^{2}} - \\dfrac{1}{\\sqrt{1 - x^{2}}}\\right]$. Collecting the two fractions over $1 - 4x^{2}$ gives the third option."
        },
        {
          n: "12",
          k: "D",
          q: "$\\displaystyle\\int \\dfrac{dx}{4e^{x} + 16e^{-x}} = $",
          o: [
            "$\\dfrac{1}{16}\\ln\\left|4e^{x} + 16e^{-x}\\right| + C$",
            "$\\dfrac{1}{8}\\sin^{-1}\\left(\\dfrac{e^{x}}{2}\\right) + C$",
            "$\\ln\\left|4e^{x} + 16\\right| + \\dfrac{1}{2}\\tan^{-1}\\left(\\dfrac{e^{-x}}{2}\\right) + C$",
            "$\\dfrac{1}{8}\\tan^{-1}\\left(\\dfrac{e^{x}}{2}\\right) + C$"
          ],
          e: "Multiply top and bottom by $e^{x}$: the integral becomes $\\displaystyle\\int\\dfrac{e^{x}dx}{4e^{2x} + 16} = \\dfrac{1}{4}\\int\\dfrac{e^{x}dx}{e^{2x} + 4}$. With $u = e^{x}$ this is $\\dfrac{1}{4}\\int\\dfrac{du}{u^{2} + 4} = \\dfrac{1}{4} \\cdot \\dfrac{1}{2}\\tan^{-1}\\dfrac{u}{2}$, which is $\\dfrac{1}{8}\\tan^{-1}\\left(\\dfrac{e^{x}}{2}\\right) + C$."
        },
        {
          n: "13",
          k: "C",
          q: "If $y = \\tan\\left(\\sinh^{-1}x\\right)$, then",
          o: [
            "$y' = \\dfrac{1 + xy^{2}}{\\sqrt{1 + x^{2}}}$",
            "$y' = \\dfrac{-(1 + y^{2})}{\\sqrt{1 - x^{2}}}$",
            "$y' = \\dfrac{1 + y^{2}}{\\sqrt{1 + x^{2}}}$",
            "$y' = \\dfrac{1 + y^{2}}{\\sqrt{x^{2} - 1}}$"
          ],
          e: "Chain rule: $y' = \\sec^{2}\\left(\\sinh^{-1}x\\right) \\cdot \\dfrac{1}{\\sqrt{1 + x^{2}}}$, since $\\dfrac{d}{dx}\\sinh^{-1}x = \\dfrac{1}{\\sqrt{1 + x^{2}}}$. And $\\sec^{2} = 1 + \\tan^{2}$, while $\\tan\\left(\\sinh^{-1}x\\right) = y$, so the top is $1 + y^{2}$."
        },
        {
          n: "14",
          k: "B",
          q: "$\\displaystyle\\int \\dfrac{dx}{x\\sqrt{9x^{2} - 1}\\,\\sec^{-1}(3x)} = $",
          o: [
            "$\\dfrac{-1}{6}\\left[\\sec^{-1}(3x)\\right]^{-2} + C$",
            "$\\ln\\left|\\sec^{-1}(3x)\\right| + C$",
            "$\\dfrac{1}{3}\\sec^{-1}(3x) + C$",
            "$\\dfrac{1}{18}\\sqrt{9x^{2} - 1} + C$"
          ],
          e: "Substitute $u = \\sec^{-1}(3x)$. Its derivative is $\\dfrac{3}{3x\\sqrt{9x^{2} - 1}} = \\dfrac{1}{x\\sqrt{9x^{2} - 1}}$, which is exactly what multiplies $dx$. The integral is $\\displaystyle\\int\\dfrac{du}{u} = \\ln|u| + C$."
        },
        {
          n: "15",
          k: "C",
          q: "For what values of $x$ does the graph of $f(x) = \\dfrac{\\csc x}{1 + \\cot x}$ have a horizontal tangent?",
          o: [
            "$\\dfrac{\\pi}{3} + n\\pi$, $n$ an integer",
            "$\\dfrac{\\pi}{2} + n\\pi$, $n$ an integer",
            "$\\dfrac{\\pi}{4} + n\\pi$, $n$ an integer",
            "$n\\pi$, $n$ an integer"
          ],
          e: "Simplify first: $\\dfrac{\\csc x}{1 + \\cot x} = \\dfrac{\\frac{1}{\\sin x}}{1 + \\frac{\\cos x}{\\sin x}} = \\dfrac{1}{\\sin x + \\cos x}$. Then $f'(x) = \\dfrac{\\sin x - \\cos x}{(\\sin x + \\cos x)^{2}}$, which is zero when $\\sin x = \\cos x$, that is $x = \\dfrac{\\pi}{4} + n\\pi$."
        }
      ]
    }
  ]
};
