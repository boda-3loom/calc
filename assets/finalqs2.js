/* The other three midterms: 2018, 2020 and 2024. Written papers, so each
   question carries a full worked solution behind the button. */
window.FINALQS.parts.push(
  {
    id: "mid2018",
    kicker: "Midterm 2018",
    title: "Midterm 2018 — Dr. Gehan Ashry",
    sub: "Spring 2018, one hour, 30 marks. Five written questions: domains and composition, a piecewise limit with continuity, a circle, two derivatives, and a pair of lines with a limit at infinity.",
    note: "The paper gives no answers, so every one below was worked out here and checked.",
    qs: [
      {
        n: "1",
        q: "If $f(x) = 1 + \\sqrt{x - 2}$ and $g(x) = x - 3$, find the domain of (a) $\\dfrac{f(x)}{g(x)}$, and (b) $(f \\circ g)(x)$.",
        sol: [
          { t: "p", x: "(a) Two conditions. The root in $f$ needs $x - 2 \\geq 0$, so $x \\geq 2$. The division needs $g(x) \\neq 0$, so $x \\neq 3$." },
          { t: "f", x: "domain of $\\dfrac{f}{g} = [2, 3) \\cup (3, \\infty)$" },
          { t: "p", x: "(b) First form the composition: $(f \\circ g)(x) = f(x - 3) = 1 + \\sqrt{(x - 3) - 2} = 1 + \\sqrt{x - 5}$." },
          { t: "p", x: "The root now needs $x - 5 \\geq 0$, so the domain is $[5, \\infty)$. Check: the input has to be allowed into $g$, which takes everything, and then the output of $g$ has to be allowed into $f$, which needs $x - 3 \\geq 2$." }
        ]
      },
      {
        n: "2",
        q: "If $f(x) = \\dfrac{x - 2}{\\sqrt{x + 7} - 3}$ for $x < 2$, and $f(x) = x^{2} + 1$ for $x \\geq 2$, find $\\lim\\limits_{x \\to 2} f(x)$. Is $f$ continuous at $x = 2$? Why?",
        sol: [
          { t: "p", x: "From the left, substitution gives $\\dfrac{0}{3 - 3} = \\dfrac{0}{0}$, so rationalise:" },
          { t: "f", x: "$\\dfrac{x - 2}{\\sqrt{x + 7} - 3} \\cdot \\dfrac{\\sqrt{x + 7} + 3}{\\sqrt{x + 7} + 3} = \\dfrac{(x - 2)\\left(\\sqrt{x + 7} + 3\\right)}{(x + 7) - 9} = \\sqrt{x + 7} + 3$" },
          { t: "p", x: "So $\\lim\\limits_{x \\to 2^{-}} f(x) = \\sqrt{9} + 3 = 6$." },
          { t: "p", x: "From the right, the second rule applies: $\\lim\\limits_{x \\to 2^{+}}\\left(x^{2} + 1\\right) = 5$." },
          { t: "p", x: "The two one-sided limits are different, so the two-sided limit does not exist, and the function is not continuous at $x = 2$: it has a jump of size 1 there." }
        ]
      },
      {
        n: "3",
        q: "Find the equation of the circle whose centre is $(3, -5)$ and whose radius equals the radius of the circle $x^{2} + y^{2} - 8x + 4y - 29 = 0$.",
          fig: FIG.frame({ minx: -5, maxx: 11, miny: -13, maxy: 3, step: 1, items: [FIG.circle({ cx: 3, cy: -5, r: 7, radiusTo: [10, -5], radiusLabel: "r = 7", centreLabel: "(3, −5)" })] }),
          figCap: "The radius comes from the first circle, r = √(16 + 4 + 29) = 7, and the new circle is drawn with centre (3, −5).",
        sol: [
          { t: "p", x: "Read the second circle: $2g = -8$ so $g = -4$, $2f = 4$ so $f = 2$, and $c = -29$. Its centre is $(4, -2)$ and its radius is" },
          { t: "f", x: "$r = \\sqrt{g^{2} + f^{2} - c} = \\sqrt{16 + 4 + 29} = \\sqrt{49} = 7$" },
          { t: "p", x: "So the required circle has centre $(3, -5)$ and radius 7:" },
          { t: "f", x: "$(x - 3)^{2} + (y + 5)^{2} = 49$" },
          { t: "p", x: "Check the second circle by completing the square: $x^{2} - 8x = (x - 4)^{2} - 16$ and $y^{2} + 4y = (y + 2)^{2} - 4$, so $(x - 4)^{2} + (y + 2)^{2} = 49$. Radius 7, confirmed." }
        ]
      },
      {
        n: "4",
        q: "Find $\\dfrac{dy}{dx}$ if (a) $y = \\log_{2}\\left(1 + 2x^{2}\\right)^{\\sin 3x}$, and (b) $y = \\cos^{7}\\left(e^{\\tan x^{2}}\\right) + \\sqrt[3]{x^{2} + 1}$.",
        sol: [
          { t: "p", x: "(a) The log of a power is the power times the log, so first simplify:" },
          { t: "f", x: "$y = \\sin 3x \\cdot \\log_{2}\\left(1 + 2x^{2}\\right)$" },
          { t: "p", x: "Now the product rule, with $\\dfrac{d}{dx}\\log_{2}u = \\dfrac{u'}{u\\ln 2}$:" },
          { t: "f", x: "$\\dfrac{dy}{dx} = 3\\cos 3x \\cdot \\log_{2}\\left(1 + 2x^{2}\\right) + \\sin 3x \\cdot \\dfrac{4x}{\\left(1 + 2x^{2}\\right)\\ln 2}$" },
          { t: "p", x: "(b) The first term is a chain of three: the power, the cosine, the exponential, the tangent, then $x^{2}$." },
          { t: "f", x: "$\\dfrac{d}{dx}\\cos^{7}\\left(e^{\\tan x^{2}}\\right) = 7\\cos^{6}\\left(e^{\\tan x^{2}}\\right)\\left(-\\sin\\left(e^{\\tan x^{2}}\\right)\\right)e^{\\tan x^{2}}\\sec^{2}\\left(x^{2}\\right)\\cdot 2x$" },
          { t: "p", x: "The second term is the cube root written as a power:" },
          { t: "f", x: "$\\dfrac{d}{dx}\\left(x^{2} + 1\\right)^{\\frac{1}{3}} = \\dfrac{1}{3}\\left(x^{2} + 1\\right)^{-\\frac{2}{3}} \\cdot 2x = \\dfrac{2x}{3\\sqrt[3]{\\left(x^{2} + 1\\right)^{2}}}$" },
          { t: "p", x: "Add the two pieces and that is the answer." }
        ]
      },
      {
        n: "5",
        q: "Show that $x^{2} - xy - 6y^{2} - 3x + 14y - 4 = 0$ represents a pair of lines, then find the equation of each line. Then evaluate $\\lim\\limits_{x \\to \\infty}\\left(\\sqrt{x^{2} + x} - x\\right)$.",
          fig: FIG.frame({ minx: -4, maxx: 8, miny: -3, maxy: 6, step: 1, items: [FIG.line({ m: 1/3, b: 1/3, minx: -4, maxx: 8 }), FIG.line({ m: -0.5, b: 2, minx: -4, maxx: 8 }), FIG.dot([2, 1], "#c08a2e"), FIG.text([2, 1], "(2, 1)", "#c08a2e", 0.5, -0.9), FIG.text([-3.6, 1.4], "x − 3y + 1 = 0", "#0f766e", 0, 0), FIG.text([3.4, 1.2], "x + 2y − 4 = 0", "#c08a2e", 0, 0)] }),
          figCap: "The quadratic splits into x − 3y + 1 = 0 and x + 2y − 4 = 0, which cross at (2, 1).",
        sol: [
          { t: "p", x: "Try the factorisation $(x - 3y + a)(x + 2y + b)$, which gives the right quadratic part: $x^{2} - xy - 6y^{2}$." },
          { t: "p", x: "Expanding and comparing: the $x$ coefficient is $a + b = -3$, the $y$ coefficient is $2a - 3b = 14$, and the constant is $ab = -4$." },
          { t: "p", x: "From $a + b = -3$ write $b = -3 - a$ and substitute: $2a - 3(-3 - a) = 5a + 9 = 14$, so $a = 1$ and $b = -4$. The product $1 \\cdot (-4) = -4$ agrees, so the factorisation is right." },
          { t: "f", x: "$(x - 3y + 1)(x + 2y - 4) = 0$" },
          { t: "p", x: "So the two lines are $x - 3y + 1 = 0$ and $x + 2y - 4 = 0$. The condition $abc + 2fgh - af^{2} - bg^{2} - ch^{2} = 0$ holds for the coefficients, which is the other way to prove the equation is a pair of lines." },
          { t: "p", x: "For the limit, multiply by the conjugate:" },
          { t: "f", x: "$\\sqrt{x^{2} + x} - x = \\dfrac{x}{\\sqrt{x^{2} + x} + x} = \\dfrac{1}{\\sqrt{1 + \\frac{1}{x}} + 1} \\to \\dfrac{1}{2}$" }
        ]
      }
    ]
  },
  {
    id: "mid2020",
    kicker: "Midterm 2020",
    title: "Midterm 2020 — Dr. Usama Aburawash and Dr. Gehan Ashry",
    sub: "Fall 2020, 45 minutes, 30 marks. Limits, two proofs with the second derivative, three derivatives by different methods, a tangency condition, and a line through the intersection of two lines.",
    note: "No answers on the paper. Every one below was worked out and checked here.",
    qs: [
      {
        n: "1 (a)",
        q: "Evaluate $\\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos x}{1 - \\cos 2x}$.",
        sol: [
          { t: "p", x: "Both the top and the bottom go to zero. Use $1 - \\cos 2x = 2\\sin^{2}x$ and $1 - \\cos x = 2\\sin^{2}\\dfrac{x}{2}$:" },
          { t: "f", x: "$\\dfrac{1 - \\cos x}{1 - \\cos 2x} = \\dfrac{2\\sin^{2}\\frac{x}{2}}{2\\sin^{2}x} = \\dfrac{\\sin^{2}\\frac{x}{2}}{\\sin^{2}x}$" },
          { t: "p", x: "Divide top and bottom by $x^{2}$ and use $\\dfrac{\\sin u}{u} \\to 1$: the top contributes $\\dfrac{1}{4}$ and the bottom contributes 1." },
          { t: "f", x: "$\\lim\\limits_{x \\to 0}\\dfrac{1 - \\cos x}{1 - \\cos 2x} = \\dfrac{1}{4}$" }
        ]
      },
      {
        n: "1 (b)",
        q: "Evaluate $\\lim\\limits_{x \\to \\infty}\\left(\\dfrac{x + 4}{x + 2}\\right)^{x + 3}$.",
        sol: [
          { t: "p", x: "This is the $1^{\\infty}$ form. Write the base as $1 + \\dfrac{2}{x + 2}$:" },
          { t: "f", x: "$\\left(1 + \\dfrac{2}{x + 2}\\right)^{x + 3} = \\left(1 + \\dfrac{2}{x + 2}\\right)^{x + 2} \\cdot \\left(1 + \\dfrac{2}{x + 2}\\right)^{1}$" },
          { t: "p", x: "The first factor tends to $e^{2}$ by the standard limit, and the second tends to 1, so the answer is $e^{2}$." }
        ]
      },
      {
        n: "1 (ii)",
        q: "If $y = \\cosh^{-1}(\\sec x)$, show that $y'' = \\sec x\\tan x$.",
        sol: [
          { t: "p", x: "The derivative of $\\cosh^{-1}u$ is $\\dfrac{u'}{\\sqrt{u^{2} - 1}}$:" },
          { t: "f", x: "$y' = \\dfrac{\\sec x\\tan x}{\\sqrt{\\sec^{2}x - 1}} = \\dfrac{\\sec x\\tan x}{\\tan x} = \\sec x$" },
          { t: "p", x: "using $\\sec^{2}x - 1 = \\tan^{2}x$ and taking $\\tan x > 0$ on the branch where $\\cosh^{-1}$ is defined." },
          { t: "p", x: "Differentiate once more:" },
          { t: "f", x: "$y'' = \\dfrac{d}{dx}\\sec x = \\sec x\\tan x$" }
        ]
      },
      {
        n: "1 (iii)",
        q: "If $x = \\sin^{-1}t$ and $y = \\sqrt{1 - t^{2}}$, prove that $y'' = -\\cos x$.",
        sol: [
          { t: "p", x: "Parametric differentiation with $t$ as the parameter:" },
          { t: "f", x: "$\\dfrac{dx}{dt} = \\dfrac{1}{\\sqrt{1 - t^{2}}}, \\qquad \\dfrac{dy}{dt} = \\dfrac{-t}{\\sqrt{1 - t^{2}}}$" },
          { t: "f", x: "$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt} = -t$" },
          { t: "p", x: "For the second derivative, divide the derivative of $\\dfrac{dy}{dx}$ with respect to $t$ by $\\dfrac{dx}{dt}$:" },
          { t: "f", x: "$y'' = \\dfrac{-1}{\\dfrac{1}{\\sqrt{1 - t^{2}}}} = -\\sqrt{1 - t^{2}}$" },
          { t: "p", x: "And $x = \\sin^{-1}t$ means $t = \\sin x$, so $\\sqrt{1 - t^{2}} = \\cos x$. Hence $y'' = -\\cos x$." }
        ]
      },
      {
        n: "2 (a)",
        q: "Find $\\dfrac{dy}{dx}$ for $y = \\operatorname{cosec}^{4}\\left(e^{4x}\\right) + \\tanh^{-1}\\left(\\sqrt{3x}\\right) + (x + 1)^{x}$.",
        sol: [
          { t: "p", x: "Three terms, three rules." },
          { t: "p", x: "First: a power of cosec, so the chain rule gives $4\\operatorname{cosec}^{3}u \\cdot (-\\operatorname{cosec}u\\cot u) \\cdot u'$, and $u' = 4e^{4x}$:" },
          { t: "f", x: "$-16e^{4x}\\operatorname{cosec}^{4}\\left(e^{4x}\\right)\\cot\\left(e^{4x}\\right)$" },
          { t: "p", x: "Second: $\\dfrac{d}{dx}\\tanh^{-1}u = \\dfrac{u'}{1 - u^{2}}$, with $u = \\sqrt{3x}$ and $u' = \\dfrac{3}{2\\sqrt{3x}}$:" },
          { t: "f", x: "$\\dfrac{1}{1 - 3x} \\cdot \\dfrac{3}{2\\sqrt{3x}}$" },
          { t: "p", x: "Third: a variable to a variable power, so take $\\ln$ first. $\\ln y_3 = x\\ln(x + 1)$, hence $y_3' = (x + 1)^{x}\\left[\\ln(x + 1) + \\dfrac{x}{x + 1}\\right]$." },
          { t: "p", x: "Add the three." }
        ]
      },
      {
        n: "2 (b)",
        q: "Find $\\dfrac{dy}{dx}$ for $y = \\ln\\left[\\dfrac{e^{2x+3}(2 - \\sin x)^{6}}{\\ln x\\sqrt{x + 2}}\\right]^{\\frac{2}{3}}$.",
        sol: [
          { t: "p", x: "Simplify with the log rules before differentiating. The power comes out in front, and the quotient becomes a difference:" },
          { t: "f", x: "$y = \\dfrac{2}{3}\\left[(2x + 3) + 6\\ln(2 - \\sin x) - \\ln(\\ln x) - \\dfrac{1}{2}\\ln(x + 2)\\right]$" },
          { t: "p", x: "Now differentiate term by term:" },
          { t: "f", x: "$\\dfrac{dy}{dx} = \\dfrac{2}{3}\\left[2 - \\dfrac{6\\cos x}{2 - \\sin x} - \\dfrac{1}{x\\ln x} - \\dfrac{1}{2(x + 2)}\\right]$" },
          { t: "p", x: "The fourth term uses $\\dfrac{d}{dx}\\ln(\\ln x) = \\dfrac{1}{x\\ln x}$." }
        ]
      },
      {
        n: "2 (c)",
        q: "Find $\\dfrac{dy}{dx}$ if $\\ln\\left(x^{2} - 2y^{2}\\right) = \\tan\\dfrac{x}{y}$.",
        sol: [
          { t: "p", x: "Differentiate both sides implicitly. On the left, the derivative of $\\ln u$ is $\\dfrac{u'}{u}$; on the right, $\\sec^{2}$ of the inside times the derivative of the inside." },
          { t: "f", x: "$\\dfrac{2x - 4yy'}{x^{2} - 2y^{2}} = \\sec^{2}\\dfrac{x}{y} \\cdot \\dfrac{y - xy'}{y^{2}}$" },
          { t: "p", x: "Multiply across by $y^{2}\\left(x^{2} - 2y^{2}\\right)$ and collect the $y'$ terms on one side:" },
          { t: "f", x: "$2xy^{2} - 4y^{2}yy' = \\left(x^{2} - 2y^{2}\\right)\\sec^{2}\\dfrac{x}{y}\\left(y - xy'\\right)$" },
          { t: "p", x: "Then solve for $y'$:" },
          { t: "f", x: "$y' = \\dfrac{2xy^{2} - y\\left(x^{2} - 2y^{2}\\right)\\sec^{2}\\dfrac{x}{y}}{4y^{3} - x\\left(x^{2} - 2y^{2}\\right)\\sec^{2}\\dfrac{x}{y}}$" }
        ]
      },
      {
        n: "3 (i)",
        q: "Find the values of $k$ such that the line $3x + 4y = k$ touches the circle $x^{2} + y^{2} = 10x$.",
          fig: FIG.frame({ minx: -4, maxx: 12, miny: -8, maxy: 8, step: 1, items: [FIG.circle({ cx: 5, cy: 0, r: 5, radiusTo: [5, 5], radiusLabel: "r = 5", centreLabel: "(5, 0)" }), FIG.line({ m: -0.75, b: 10, minx: -4, maxx: 12 }), FIG.line({ m: -0.75, b: -2.5, minx: -4, maxx: 12 }), FIG.text([6.8, 6.4], "k = 40", "#0f766e", 0, 0), FIG.text([-3.6, -1.4], "k = −10", "#c08a2e", 0, 0)] }),
          figCap: "The circle has centre (5, 0) and radius 5; the two tangents of slope −3/4 give k = 40 and k = −10.",
        sol: [
          { t: "p", x: "Complete the square on the circle: $x^{2} - 10x + y^{2} = 0$, so $(x - 5)^{2} + y^{2} = 25$. Centre $(5, 0)$ and radius 5." },
          { t: "p", x: "Tangency means the distance from the centre to the line equals the radius:" },
          { t: "f", x: "$\\dfrac{|3(5) + 4(0) - k|}{\\sqrt{9 + 16}} = 5 \\implies |15 - k| = 25$" },
          { t: "p", x: "So $15 - k = 25$ or $15 - k = -25$, giving $k = -10$ or $k = 40$. The two tangents are the two parallel lines above and below the circle." }
        ]
      },
      {
        n: "3 (ii)",
        q: "Find the equation of the line passing through the point of intersection of the lines $3x + 2y = 6$ and $5x - 4y = 32$, and perpendicular to the line $4x + 3y = 10$.",
          fig: FIG.frame({ minx: -3, maxx: 9, miny: -9, maxy: 4, step: 1, items: [FIG.line({ m: -1.5, b: 3, minx: -3, maxx: 9 }), FIG.line({ m: 1.25, b: -8, minx: -3, maxx: 9 }), FIG.line({ m: 0.75, b: -6, minx: -3, maxx: 9 }), FIG.dot([4, -3], "#c08a2e"), FIG.text([4, -3], "(4, −3)", "#c08a2e", 0.5, 1.6), FIG.text([5.4, -2.4], "3x − 4y = 24", "#0b4f4a", 0, 0)] }),
          figCap: "The two given lines meet at (4, −3), and the required line goes through that point with slope 3/4.",
        sol: [
          { t: "p", x: "Solve the two lines together. Multiply the first by 2: $6x + 4y = 12$. Add it to the second:" },
          { t: "f", x: "$11x = 44 \\implies x = 4, \\qquad 3(4) + 2y = 6 \\implies y = -3$" },
          { t: "p", x: "The point is $(4, -3)$. The slope of $4x + 3y = 10$ is $-\\dfrac{4}{3}$, so the perpendicular slope is $\\dfrac{3}{4}$." },
          { t: "f", x: "$y + 3 = \\dfrac{3}{4}(x - 4) \\implies 3x - 4y - 24 = 0$" },
          { t: "p", x: "Check: $(4, -3)$ gives $12 + 12 - 24 = 0$, and the slopes $\\dfrac{3}{4} \\cdot \\left(-\\dfrac{4}{3}\\right) = -1$." }
        ]
      }
    ]
  },
  {
    id: "mid2024",
    kicker: "Midterm 2024",
    title: "Midterm 2024 — Dr. Amira Mostafa and Dr. Hanaa Rezqalla",
    sub: "Model A, one hour, 30 marks. Two hard derivatives, the domain of a composition, a pair of lines with the angle between them, a parametric proof, a continuity discussion, an inverse with its domain and range, a distance, and a division ratio.",
    note: "No answers on the paper. Every one below was worked out and checked here.",
    qs: [
      {
        n: "1 (a) i",
        q: "Find $\\dfrac{dy}{dx}$ if $x^{2}y^{2} + \\sec x^{2} = \\log_{10}\\left(x^{2} + y^{2}\\right)$.",
        sol: [
          { t: "p", x: "Every term is a function of $x$ through $y$, so differentiate implicitly. Remember $\\dfrac{d}{dx}\\sec u = \\sec u\\tan u \\cdot u'$ and $\\dfrac{d}{dx}\\log_{10}u = \\dfrac{u'}{u\\ln 10}$." },
          { t: "f", x: "$2xy^{2} + 2x^{2}yy' + 2x\\sec x^{2}\\tan x^{2} = \\dfrac{2x + 2yy'}{\\left(x^{2} + y^{2}\\right)\\ln 10}$" },
          { t: "p", x: "Multiply through by $\\left(x^{2} + y^{2}\\right)\\ln 10$ and collect the $y'$ terms:" },
          { t: "f", x: "$y'\\left[2x^{2}y\\left(x^{2} + y^{2}\\right)\\ln 10 - 2y\\right] = 2x - 2x\\left(x^{2} + y^{2}\\right)\\ln 10\\left(y^{2} + \\sec x^{2}\\tan x^{2}\\right)$" },
          { t: "p", x: "Divide to get $y'$ on its own. The expression is long but the method is the four steps above: differentiate, multiply out, collect, divide." }
        ]
      },
      {
        n: "1 (a) ii",
        q: "Find $\\dfrac{dy}{dx}$ if $y = \\dfrac{\\cos x^{4}\\sqrt[3]{x^{2} + e^{x}}}{\\tanh^{3}x \\cdot x^{\\sin^{-1}x}}$.",
        sol: [
          { t: "p", x: "A quotient of powers with the variable in an exponent: take $\\ln$ first." },
          { t: "f", x: "$\\ln y = \\ln\\cos x^{4} + \\dfrac{1}{3}\\ln\\left(x^{2} + e^{x}\\right) - 3\\ln\\tanh x - \\sin^{-1}x \\cdot \\ln x$" },
          { t: "p", x: "Differentiate both sides:" },
          { t: "f", x: "$\\dfrac{y'}{y} = -\\dfrac{4x^{3}\\sin x^{4}}{\\cos x^{4}} + \\dfrac{2x + e^{x}}{3\\left(x^{2} + e^{x}\\right)} - \\dfrac{3\\operatorname{sech}^{2}x}{\\tanh x} - \\left[\\dfrac{\\ln x}{\\sqrt{1 - x^{2}}} + \\dfrac{\\sin^{-1}x}{x}\\right]$" },
          { t: "p", x: "Multiply the whole right side by $y$, which is the original expression, and that is the answer." }
        ]
      },
      {
        n: "1 (b)",
        q: "Find the domain of the composite function $f \\circ g$ where $f(x) = \\dfrac{1}{x + 2}$ and $g(x) = \\ln(1 - 4x)$.",
        sol: [
          { t: "p", x: "First, the input has to be allowed into $g$: the logarithm needs $1 - 4x > 0$, so $x < \\dfrac{1}{4}$." },
          { t: "p", x: "Second, the output of $g$ has to be allowed into $f$, so it must not be $-2$:" },
          { t: "f", x: "$\\ln(1 - 4x) = -2 \\implies 1 - 4x = e^{-2} \\implies x = \\dfrac{1 - e^{-2}}{4}$" },
          { t: "p", x: "That single value is removed from the interval:" },
          { t: "f", x: "$D_{f \\circ g} = \\left(-\\infty, \\dfrac{1}{4}\\right) \\setminus \\left\\{\\dfrac{1 - e^{-2}}{4}\\right\\}$" },
          { t: "p", x: "Note the value is about $0.216$, which is inside the interval, so the exclusion really does bite." }
        ]
      },
      {
        n: "1 (c)",
        q: "Show that $2x^{2} - 3xy + y^{2} - 3x + y - 2 = 0$ represents a pair of straight lines, then find the equation of each line and the angle between them.",
          fig: FIG.frame({ minx: -6, maxx: 4, miny: -9, maxy: 2, step: 1, items: [FIG.line({ m: 2, b: 1, minx: -6, maxx: 4 }), FIG.line({ m: 1, b: -2, minx: -6, maxx: 4 }), FIG.dot([-3, -5], "#c08a2e"), FIG.text([-3, -5], "(−3, −5)", "#c08a2e", 0, 1.6), FIG.text([-1.6, 1.2], "y = 2x + 1", "#0f766e", 0, 0), FIG.text([1.4, -0.8], "y = x − 2", "#c08a2e", 0, 0)] }),
          figCap: "The pair splits into y = 2x + 1 and y = x − 2, crossing at (−3, −5); the angle between them has tan θ = 1/3.",
        sol: [
          { t: "p", x: "Try $(2x - y + a)(x - y + b)$, which reproduces the quadratic part $2x^{2} - 3xy + y^{2}$." },
          { t: "p", x: "Expanding and comparing: the $x$ coefficient is $2b + a = -3$, the $y$ coefficient is $-(a + b) = 1$, so $a + b = -1$, and the constant is $ab = -2$." },
          { t: "p", x: "From $a + b = -1$ write $a = -1 - b$ and substitute: $2b - 1 - b = b - 1 = -3$, so $b = -2$ and $a = 1$. The product $1 \\cdot (-2) = -2$ agrees." },
          { t: "f", x: "$(2x - y + 1)(x - y - 2) = 0$" },
          { t: "p", x: "The two lines are $2x - y + 1 = 0$ and $x - y - 2 = 0$, with slopes 2 and 1." },
          { t: "p", x: "The angle between them:" },
          { t: "f", x: "$\\tan\\theta = \\left|\\dfrac{1 - 2}{1 + 2 \\cdot 1}\\right| = \\dfrac{1}{3} \\implies \\theta = \\tan^{-1}\\dfrac{1}{3} \\approx 18.4^{\\circ}$" }
        ]
      },
      {
        n: "2 (a)",
        q: "If $y = 2\\sin^{-1}t$ and $x = 2\\cos^{-1}t$, prove that $y'' = 0$.",
        sol: [
          { t: "p", x: "Differentiate both with respect to $t$:" },
          { t: "f", x: "$\\dfrac{dy}{dt} = \\dfrac{2}{\\sqrt{1 - t^{2}}}, \\qquad \\dfrac{dx}{dt} = -\\dfrac{2}{\\sqrt{1 - t^{2}}}$" },
          { t: "p", x: "Then" },
          { t: "f", x: "$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt} = -1$" },
          { t: "p", x: "The first derivative is a constant, so its derivative is zero: $y'' = 0$." },
          { t: "p", x: "Check the sense of it: $\\sin^{-1}t + \\cos^{-1}t = \\dfrac{\\pi}{2}$, so $y + x = \\pi$ and $y = \\pi - x$, a straight line of slope $-1$." }
        ]
      },
      {
        n: "2 (b)",
        q: "Discuss the continuity of $f(x) = x\\sin\\dfrac{1}{x}$ for $x \\neq 0$, and $f(0) = 0$.",
        sol: [
          { t: "p", x: "The only point in question is $x = 0$, since for $x \\neq 0$ the function is a product of continuous functions." },
          { t: "p", x: "The sine is always between $-1$ and $1$, so" },
          { t: "f", x: "$-|x| \\leq x\\sin\\dfrac{1}{x} \\leq |x|$" },
          { t: "p", x: "Both ends go to 0 as $x \\to 0$, so by the sandwich theorem $\\lim\\limits_{x \\to 0} f(x) = 0$." },
          { t: "p", x: "And $f(0) = 0$, so the limit equals the value: the function is continuous at 0, and therefore continuous everywhere on $\\mathbb{R}$." }
        ]
      },
      {
        n: "2 (c)",
        q: "Find the inverse of $f(x) = \\dfrac{x - 5}{2x + 3}$, and state the domain and range of the function.",
        sol: [
          { t: "p", x: "Write $y = \\dfrac{x - 5}{2x + 3}$ and solve for $x$:" },
          { t: "f", x: "$y(2x + 3) = x - 5 \\implies 2xy + 3y = x - 5 \\implies x(2y - 1) = -5 - 3y$" },
          { t: "f", x: "$x = \\dfrac{5 + 3y}{1 - 2y} \\implies f^{-1}(x) = \\dfrac{5 + 3x}{1 - 2x}$" },
          { t: "p", x: "Domain of $f$: $2x + 3 \\neq 0$, so $x \\neq -\\dfrac{3}{2}$." },
          { t: "p", x: "Range of $f$: the horizontal asymptote is $y = \\dfrac{1}{2}$, and no value of $x$ gives it, so the range is $\\mathbb{R} \\setminus \\left\\{\\dfrac{1}{2}\\right\\}$. That is exactly the domain of $f^{-1}$, as it must be." }
        ]
      },
      {
        n: "2 (d)",
        q: "Find the perpendicular distance from the point $(-5, 0)$ to the line $x + 3y - 1 = 0$.",
          fig: FIG.frame({ minx: -7, maxx: 3, miny: -2, maxy: 5, step: 1, items: [FIG.line({ m: -1/3, b: 1/3, minx: -7, maxx: 3 }), FIG.dot([-5, 0], "#b0392f"), FIG.text([-5, 0], "(−5, 0)", "#b0392f", 1, 1.6), FIG.dashed([-5, 0], [-4.4, 1.8], "#c08a2e", "3√10 / 5", [-4.2, 1.1])] }),
          figCap: "The perpendicular from (−5, 0) to x + 3y − 1 = 0 measures 3√10/5.",
        sol: [
          { t: "f", x: "$d = \\dfrac{|1(-5) + 3(0) - 1|}{\\sqrt{1 + 9}} = \\dfrac{6}{\\sqrt{10}} = \\dfrac{3\\sqrt{10}}{5}$" },
          { t: "p", x: "Numerically that is about $1.897$. The rationalised form $\\dfrac{3\\sqrt{10}}{5}$ is the one to give." }
        ]
      },
      {
        n: "2 (e)",
        q: "In what ratio does the point $(1, 2)$ divide the segment joining $(-4, 5)$ and $(11, -4)$? Determine whether it is internal or external.",
          fig: FIG.frame({ minx: -6, maxx: 13, miny: -6, maxy: 7, step: 1, items: [FIG.seg([-4, 5], [11, -4], "#0f766e"), FIG.dot([-4, 5], "#0b4f4a"), FIG.dot([11, -4], "#0b4f4a"), FIG.dot([1, 2], "#c08a2e"), FIG.text([1, 2], "(1, 2)", "#c08a2e", 0.5, -0.9), FIG.text([-4, 5], "(−4, 5)", "#0b4f4a", 1, -0.8), FIG.text([11, -4], "(11, −4)", "#0b4f4a", 1, 1.6)] }),
          figCap: "(1, 2) sits on the segment, one part to two parts from the two ends: an internal division in the ratio 1 : 2.",
        sol: [
          { t: "p", x: "First check the point is on the segment at all. The slope from $(-4, 5)$ to $(11, -4)$ is $\\dfrac{-4 - 5}{11 + 4} = -\\dfrac{3}{5}$, and the slope from $(-4, 5)$ to $(1, 2)$ is $\\dfrac{2 - 5}{1 + 4} = -\\dfrac{3}{5}$. Equal, so the three points are collinear." },
          { t: "p", x: "Let the ratio be $m : n$ from $(-4, 5)$ towards $(11, -4)$. The section formula on the $x$-coordinates:" },
          { t: "f", x: "$1 = \\dfrac{11m - 4n}{m + n} \\implies m + n = 11m - 4n \\implies 5n = 10m \\implies m : n = 1 : 2$" },
          { t: "p", x: "Check on the $y$-coordinates: $\\dfrac{1(-4) + 2(5)}{3} = \\dfrac{6}{3} = 2$, which is the given point." },
          { t: "p", x: "The point lies between the two ends, since the ratio is positive, so the division is internal, in the ratio $1 : 2$." }
        ]
      }
    ]
  }
);
