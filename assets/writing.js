window.WRITING = {
  meta: {
    lede: "Written questions on the two parts of the course. Each one is an exam-style question that asks for full working, and each one has the complete solution behind the button on its right, step by step, with the check at the end that proves the answer.",
    ar: "أسئلة مقالية على القسمين، وكل سؤال معاه حل كامل بالخطوات والتحقق في الآخر. دوس «عرض الإجابة» تشوف الحل، ودوس تاني تقفله.",
    note: "Every answer on this page was worked out and checked before it went up: each integral is differentiated back, each limit is confirmed by the form it came from, and each curve is tested on its own points."
  },
  sections: [
    {
      id: "calc",
      en: "Calculus",
      ar: "كالكولس ١",
      lede: "Functions and their domains, limits, continuity, differentiation in all its forms, and integration.",
      questions: [
        {
          q: "Find the domain and the range of $f(x) = \\dfrac{3}{x - 2} + 1$.",
          b: [
            { t: "p", x: "Domain first. The only obstruction is the denominator: $x - 2 = 0$ gives $x = 2$, so the domain is $\\mathbb{R} \\setminus \\{2\\}$." },
            { t: "p", x: "For the range, write $y = \\dfrac{3}{x - 2} + 1$ and solve for $x$:" },
            { t: "f", x: "$y - 1 = \\dfrac{3}{x - 2} \\implies x - 2 = \\dfrac{3}{y - 1} \\implies x = 2 + \\dfrac{3}{y - 1}$" },
            { t: "p", x: "This gives a real $x$ for every $y$ except $y = 1$, where the denominator vanishes. So the range is $\\mathbb{R} \\setminus \\{1\\}$." },
            { t: "p", x: "Check: the horizontal asymptote is $y = 1$, which is exactly the value the range leaves out, and the vertical asymptote is $x = 2$, the value the domain leaves out." }
          ]
        },
        {
          q: "Evaluate $\\lim\\limits_{x \\to 2} \\dfrac{x^{3} - 8}{x^{2} - 4}$.",
          b: [
            { t: "p", x: "Substitution gives $\\dfrac{8 - 8}{4 - 4} = \\dfrac{0}{0}$, so both top and bottom carry the factor $(x - 2)$." },
            { t: "f", x: "$x^{3} - 8 = (x - 2)\\left(x^{2} + 2x + 4\\right), \\qquad x^{2} - 4 = (x - 2)(x + 2)$" },
            { t: "p", x: "Cancel the common factor and substitute:" },
            { t: "f", x: "$\\lim\\limits_{x \\to 2} \\dfrac{x^{2} + 2x + 4}{x + 2} = \\dfrac{4 + 4 + 4}{4} = 3$" },
            { t: "p", x: "Check with the derivative of the top and the bottom at 2, since the form is $\\frac{0}{0}$: $\\dfrac{3x^{2}}{2x}$ at $x = 2$ is $\\dfrac{12}{4} = 3$. The same answer, which confirms the factorisation." }
          ]
        },
        {
          q: "Evaluate $\\lim\\limits_{x \\to \\infty}\\left(\\sqrt{4x^{2} + 3x} - 2x\\right)$.",
          b: [
            { t: "p", x: "As written this is the $\\infty - \\infty$ form. Multiply and divide by the conjugate:" },
            { t: "f", x: "$\\dfrac{\\left(4x^{2} + 3x\\right) - 4x^{2}}{\\sqrt{4x^{2} + 3x} + 2x} = \\dfrac{3x}{\\sqrt{4x^{2} + 3x} + 2x}$" },
            { t: "p", x: "Divide top and bottom by $x$ (and take $x > 0$, which is the case as $x \\to +\\infty$):" },
            { t: "f", x: "$\\dfrac{3}{\\sqrt{4 + \\dfrac{3}{x}} + 2} \\to \\dfrac{3}{2 + 2} = \\dfrac{3}{4}$" },
            { t: "p", x: "Check numerically: at $x = 100$ the expression is $\\sqrt{40300} - 200 = 200.748 - 200 = 0.748$, which is close to $0.75$." }
          ]
        },
        {
          q: "Find the value of $k$ that makes $f(x) = \\dfrac{x^{2} - 9}{x - 3}$ for $x \\neq 3$, and $f(3) = k$, continuous at $x = 3$.",
          b: [
            { t: "p", x: "Continuity at 3 needs $\\lim\\limits_{x \\to 3} f(x) = f(3)$." },
            { t: "p", x: "The limit: substitution gives $\\frac{0}{0}$, so factor the top." },
            { t: "f", x: "$\\lim\\limits_{x \\to 3} \\dfrac{(x - 3)(x + 3)}{x - 3} = \\lim\\limits_{x \\to 3}(x + 3) = 6$" },
            { t: "p", x: "So the function has a removable hole at 3, and filling it with the value of the limit gives $k = 6$." },
            { t: "p", x: "Check: with $k = 6$ the three conditions hold, $f(3)$ is defined, the limit exists, and the two are equal." }
          ]
        },
        {
          q: "Differentiate $y = \\dfrac{\\left(x^{2} + 1\\right)^{3}}{(2x - 1)^{2}}$.",
          b: [
            { t: "p", x: "A quotient of powers is the case for logarithmic differentiation. Take $\\ln$ of both sides:" },
            { t: "f", x: "$\\ln y = 3\\ln\\left(x^{2} + 1\\right) - 2\\ln(2x - 1)$" },
            { t: "p", x: "Differentiate both sides with respect to $x$:" },
            { t: "f", x: "$\\dfrac{y'}{y} = \\dfrac{6x}{x^{2} + 1} - \\dfrac{4}{2x - 1}$" },
            { t: "p", x: "Multiply by $y$:" },
            { t: "f", x: "$y' = \\dfrac{\\left(x^{2} + 1\\right)^{3}}{(2x - 1)^{2}}\\left[\\dfrac{6x}{x^{2} + 1} - \\dfrac{4}{2x - 1}\\right]$" },
            { t: "p", x: "Check at $x = 0$: the formula gives $1 \\cdot (0 - (-4)) = 4$, and differentiating the original at 0 directly, $y = 1/(1) = 1$ near 0 with $y = (1 + 3x^{2}\\ldots)(1 + 4x\\ldots) \\approx 1 + 4x$, gives slope 4 as well." }
          ]
        },
        {
          q: "If $x^{2} + xy + y^{2} = 7$, find $\\dfrac{dy}{dx}$ and the slope of the tangent at the point $(1, 2)$.",
          b: [
            { t: "p", x: "Differentiate both sides with respect to $x$, remembering that $y$ is a function of $x$ and that $xy$ needs the product rule:" },
            { t: "f", x: "$2x + \\left(y + x\\dfrac{dy}{dx}\\right) + 2y\\dfrac{dy}{dx} = 0$" },
            { t: "p", x: "Collect the $\\dfrac{dy}{dx}$ terms:" },
            { t: "f", x: "$\\dfrac{dy}{dx}(x + 2y) = -(2x + y) \\implies \\dfrac{dy}{dx} = -\\dfrac{2x + y}{x + 2y}$" },
            { t: "p", x: "At $(1, 2)$: $\\dfrac{dy}{dx} = -\\dfrac{2 + 2}{1 + 4} = -\\dfrac{4}{5}$." },
            { t: "p", x: "Check that the point is on the curve: $1 + 2 + 4 = 7$. It is, so the slope belongs to the curve at that point." }
          ]
        },
        {
          q: "For the curve $x = \\dfrac{t}{1 + t}$, $y = \\dfrac{t^{2}}{1 + t}$, find $\\dfrac{dy}{dx}$ in terms of $t$.",
          b: [
            { t: "p", x: "Parametric differentiation: $\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$." },
            { t: "f", x: "$\\dfrac{dx}{dt} = \\dfrac{(1)(1 + t) - t(1)}{(1 + t)^{2}} = \\dfrac{1}{(1 + t)^{2}}$" },
            { t: "f", x: "$\\dfrac{dy}{dt} = \\dfrac{2t(1 + t) - t^{2}(1)}{(1 + t)^{2}} = \\dfrac{2t + t^{2}}{(1 + t)^{2}}$" },
            { t: "p", x: "Divide, and the $(1 + t)^{2}$ cancels:" },
            { t: "f", x: "$\\dfrac{dy}{dx} = 2t + t^{2} = t(2 + t)$" },
            { t: "p", x: "Check at $t = 1$: the point is $\\left(\\dfrac{1}{2}, \\dfrac{1}{2}\\right)$ and the slope is 3. From the curve itself, $x = \\dfrac{t}{1+t}$ and $y = t \\cdot x$, so $y = tx$ and $\\dfrac{dy}{dx} = t + x\\dfrac{dt}{dx}$; with $\\dfrac{dx}{dt} = \\dfrac{1}{(1+t)^{2}} = \\dfrac{1}{4}$ at $t = 1$, this gives $1 + \\dfrac{1}{2} \\cdot 4 = 3$. The same." }
          ]
        },
        {
          q: "Evaluate $\\displaystyle\\int x^{2}e^{x}\\,dx$.",
          b: [
            { t: "p", x: "By parts twice, or by the tabular method. Differentiate $x^{2}$ down to zero and integrate $e^{x}$ twice:" },
            { t: "f", x: "$\\begin{array}{c|c} x^{2} & e^{x} \\\\ 2x & e^{x} \\\\ 2 & e^{x} \\\\ 0 & e^{x} \\end{array}$" },
            { t: "p", x: "Multiply diagonally with alternating signs:" },
            { t: "f", x: "$\\displaystyle\\int x^{2}e^{x}dx = x^{2}e^{x} - 2xe^{x} + 2e^{x} + C = e^{x}\\left(x^{2} - 2x + 2\\right) + C$" },
            { t: "p", x: "Check by differentiating the answer:" },
            { t: "f", x: "$\\dfrac{d}{dx}\\left[e^{x}\\left(x^{2} - 2x + 2\\right)\\right] = e^{x}\\left(x^{2} - 2x + 2\\right) + e^{x}(2x - 2) = x^{2}e^{x}$" },
            { t: "p", x: "The derivative is the integrand, so the answer is right." }
          ]
        },
        {
          q: "Evaluate $\\displaystyle\\int \\sin^{3}x\\,dx$.",
          b: [
            { t: "p", x: "The power of sine is odd, so save one factor of $\\sin x$ and convert the rest with $\\sin^{2}x = 1 - \\cos^{2}x$:" },
            { t: "f", x: "$\\displaystyle\\int \\sin^{3}x\\,dx = \\int \\sin x\\left(1 - \\cos^{2}x\\right)dx$" },
            { t: "p", x: "Let $u = \\cos x$, so $du = -\\sin x\\,dx$, and the integral becomes $-\\displaystyle\\int\\left(1 - u^{2}\\right)du$:" },
            { t: "f", x: "$= -u + \\dfrac{u^{3}}{3} + C = -\\cos x + \\dfrac{\\cos^{3}x}{3} + C$" },
            { t: "p", x: "Check by differentiating: $\\sin x - \\cos^{2}x\\sin x = \\sin x\\left(1 - \\cos^{2}x\\right) = \\sin^{3}x$. Correct." }
          ]
        },
        {
          q: "Evaluate $\\displaystyle\\int_{0}^{\\pi/2} \\cos x\\,dx$.",
          b: [
            { t: "p", x: "An antiderivative of $\\cos x$ is $\\sin x$, so the fundamental theorem gives:" },
            { t: "f", x: "$\\displaystyle\\int_{0}^{\\pi/2} \\cos x\\,dx = \\left[\\sin x\\right]_{0}^{\\pi/2} = \\sin\\dfrac{\\pi}{2} - \\sin 0 = 1 - 0 = 1$" },
            { t: "p", x: "The answer is a number, not a family, because the integral is definite. Geometrically it is the area under one arch of the cosine from 0 to $\\dfrac{\\pi}{2}$, which is exactly 1 square unit." }
          ]
        }
      ]
    },
    {
      id: "geo",
      en: "Geometry",
      ar: "الهندسة",
      lede: "Straight lines, pairs of lines, the circle, the parabola and the ellipse.",
      questions: [
        {
          q: "Find the equation of the line through $(3, -2)$ perpendicular to $2x - 3y + 4 = 0$.",
          fig: FIG.frame({ minx: -2, maxx: 6, miny: -5, maxy: 3, step: 1, items: [FIG.line({ m: 2/3, b: 4/3, minx: -2, maxx: 6 }), FIG.line({ m: -1.5, b: 2.5, minx: -2, maxx: 6 }), FIG.dot([3, -2], "#c08a2e"), FIG.text([3, -2], "(3, −2)", "#c08a2e", 1, 1.6), FIG.text([-1.8, 0.4], "2x − 3y + 4 = 0", "#0f766e", 0, 0)] }),
          figCap: "The given line has slope 2/3, so the perpendicular through (3, −2) has slope −3/2.",
          b: [
            { t: "p", x: "The slope of the given line: solve for $y$, giving $y = \\dfrac{2}{3}x + \\dfrac{4}{3}$, so its slope is $\\dfrac{2}{3}$." },
            { t: "p", x: "A perpendicular line has the negative reciprocal slope: $m = -\\dfrac{3}{2}$." },
            { t: "p", x: "Point-slope through $(3, -2)$:" },
            { t: "f", x: "$y + 2 = -\\dfrac{3}{2}(x - 3) \\implies 2y + 4 = -3x + 9 \\implies 3x + 2y - 5 = 0$" },
            { t: "p", x: "Check: the point gives $9 - 4 - 5 = 0$, and the slopes $\\dfrac{2}{3} \\cdot \\left(-\\dfrac{3}{2}\\right) = -1$." }
          ]
        },
        {
          q: "Find the distance between the parallel lines $3x + 4y = 7$ and $3x + 4y = 17$.",
          fig: FIG.frame({ minx: -2, maxx: 6, miny: -1, maxy: 6, step: 1, items: [FIG.line({ m: -0.75, b: 1.75, minx: -2, maxx: 6 }), FIG.line({ m: -0.75, b: 4.25, minx: -2, maxx: 6 }), FIG.dashed([1, 2.5], [2.2, 2.5], "#c08a2e", "d = 2", [1.6, 2.5])] }),
          figCap: "Two parallel lines with the same coefficients: the gap between them is 2.",
          b: [
            { t: "p", x: "For two parallel lines written with the same coefficients, the distance is the difference of the constants over the square root of the sum of squares:" },
            { t: "f", x: "$d = \\dfrac{|c_{2} - c_{1}|}{\\sqrt{a^{2} + b^{2}}} = \\dfrac{|17 - 7|}{\\sqrt{9 + 16}} = \\dfrac{10}{5} = 2$" },
            { t: "p", x: "Check another way: take the point $(1, 1)$ on the first line, since $3 + 4 = 7$. Its distance to the second line is $\\dfrac{|3 + 4 - 17|}{5} = \\dfrac{10}{5} = 2$. The same." }
          ]
        },
        {
          q: "Find the centre and the radius of the circle $x^{2} + y^{2} - 6x + 8y - 11 = 0$.",
          fig: FIG.frame({ minx: -4, maxx: 10, miny: -11, maxy: 3, step: 1, items: [FIG.circle({ cx: 3, cy: -4, r: 6, radiusTo: [9, -4], radiusLabel: "r = 6", centreLabel: "(3, −4)" })] }),
          figCap: "Centre (3, −4) and radius 6, read off the completed square.",
          b: [
            { t: "p", x: "Match with $x^{2} + y^{2} + 2gx + 2fy + c = 0$: here $2g = -6$ so $g = -3$, $2f = 8$ so $f = 4$, and $c = -11$." },
            { t: "f", x: "$\\text{centre} = (-g, -f) = (3, -4), \\qquad r = \\sqrt{g^{2} + f^{2} - c} = \\sqrt{9 + 16 + 11} = 6$" },
            { t: "p", x: "Check by completing the square instead: $x^{2} - 6x = (x - 3)^{2} - 9$ and $y^{2} + 8y = (y + 4)^{2} - 16$, so the equation is $(x - 3)^{2} + (y + 4)^{2} = 36$, which is centre $(3, -4)$ and radius 6. The same." }
          ]
        },
        {
          q: "Find the equation of the circle whose diameter is the segment joining $A(1, 2)$ and $B(5, 8)$.",
          fig: FIG.frame({ minx: -1, maxx: 7, miny: 0, maxy: 10, step: 1, items: [FIG.circle({ cx: 3, cy: 5, r: 3.606, centreLabel: "(3, 5)" }), FIG.seg([1, 2], [5, 8], "#c08a2e"), FIG.dot([1, 2], "#0b4f4a"), FIG.dot([5, 8], "#0b4f4a"), FIG.text([1, 2], "A(1, 2)", "#0b4f4a", 1, 1.6), FIG.text([5, 8], "B(5, 8)", "#0b4f4a", 0, -0.9)] }),
          figCap: "The midpoint of AB is the centre, and half of AB is the radius.",
          b: [
            { t: "p", x: "The centre is the midpoint of the diameter:" },
            { t: "f", x: "$C = \\left(\\dfrac{1 + 5}{2}, \\dfrac{2 + 8}{2}\\right) = (3, 5)$" },
            { t: "p", x: "The radius is half the diameter, that is the distance from the centre to one end:" },
            { t: "f", x: "$r = \\sqrt{(5 - 3)^{2} + (8 - 5)^{2}} = \\sqrt{4 + 9} = \\sqrt{13}$" },
            { t: "p", x: "So the equation is:" },
            { t: "f", x: "$(x - 3)^{2} + (y - 5)^{2} = 13$" },
            { t: "p", x: "Check that both ends satisfy it: for $A$, $4 + 9 = 13$; for $B$, $4 + 9 = 13$. Both are on the circle, which they must be since they are the ends of a diameter." }
          ]
        },
        {
          q: "Show that the line $2x + y = 5$ touches the circle $x^{2} + y^{2} = 5$, and find the point of contact.",
          fig: FIG.frame({ minx: -4, maxx: 6, miny: -3, maxy: 6, step: 1, items: [FIG.circle({ cx: 0, cy: 0, r: 2.236, centre: false }), FIG.line({ m: -2, b: 5, minx: -4, maxx: 6 }), FIG.dashed([0, 0], [2, 1], "#c08a2e"), FIG.dot([2, 1], "#c08a2e"), FIG.text([2, 1], "(2, 1)", "#c08a2e", 0, -0.9)] }),
          figCap: "The distance from the centre to the line equals the radius, so the line touches at (2, 1).",
          b: [
            { t: "p", x: "The circle has centre $(0, 0)$ and radius $\\sqrt{5}$. The line is $2x + y - 5 = 0$." },
            { t: "f", x: "$d = \\dfrac{|2(0) + (0) - 5|}{\\sqrt{4 + 1}} = \\dfrac{5}{\\sqrt{5}} = \\sqrt{5}$" },
            { t: "p", x: "The distance equals the radius, so the line is a tangent." },
            { t: "p", x: "The point of contact is the foot of the perpendicular from the centre to the line. The perpendicular through the origin in the direction $(2, 1)$ is the line $(x, y) = s(2, 1)$, and substituting into the tangent: $2(2s) + s = 5$, so $5s = 5$ and $s = 1$." },
            { t: "p", x: "The point of contact is $(2, 1)$. Check it on both: $4 + 1 = 5$ on the circle, and $2(2) + 1 = 5$ on the line." }
          ]
        },
        {
          q: "Find the equation of the pair of lines through the origin with slopes $2$ and $-3$.",
          fig: FIG.frame({ minx: -3, maxx: 3, miny: -6, maxy: 6, step: 1, items: [FIG.pair({ minx: -3, maxx: 3, lines: [{ m: 2 }, { m: -3, c: "#c08a2e" }] }), FIG.text([1.4, 4.4], "y = 2x", "#0f766e", 0, 0), FIG.text([1.6, -4.4], "y = −3x", "#c08a2e", 0, 0)] }),
          figCap: "The pair is (y − 2x)(y + 3x) = 0, which multiplies out to y² + xy − 6x² = 0.",
          b: [
            { t: "p", x: "A line through the origin of slope $m$ is $y = mx$, that is $y - mx = 0$. The pair is the product of the two:" },
            { t: "f", x: "$(y - 2x)(y + 3x) = 0$" },
            { t: "p", x: "Expand:" },
            { t: "f", x: "$y^{2} + 3xy - 2xy - 6x^{2} = y^{2} + xy - 6x^{2} = 0$" },
            { t: "p", x: "Check against the coefficient conditions: $a = -6$, $2h = 1$, $b = 1$. The sum of the slopes should be $-\\dfrac{2h}{b} = -1$, and $2 + (-3) = -1$. The product should be $\\dfrac{a}{b} = -6$, and $2 \\times (-3) = -6$. Both hold." }
          ]
        },
        {
          q: "Find the acute angle between the two lines $x^{2} - 5xy + 6y^{2} = 0$.",
          fig: FIG.frame({ minx: -3, maxx: 3, miny: -6, maxy: 6, step: 1, items: [FIG.pair({ minx: -3, maxx: 3, lines: [{ m: 3 }, { m: 2, c: "#c08a2e" }] }), FIG.text([1.1, 4.6], "y = 3x", "#0f766e", 0, 0), FIG.text([1.7, 3.4], "y = 2x", "#c08a2e", 0, 0)] }),
          figCap: "The pair splits into y = 3x and y = 2x, two close lines, which is why the angle is small.",
          b: [
            { t: "p", x: "Read the coefficients against $ax^{2} + 2hxy + by^{2} = 0$: $a = 1$, $2h = -5$ so $h = -\\dfrac{5}{2}$, and $b = 6$." },
            { t: "f", x: "$\\tan\\theta = \\dfrac{2\\sqrt{h^{2} - ab}}{|a + b|} = \\dfrac{2\\sqrt{\\dfrac{25}{4} - 6}}{7} = \\dfrac{2 \\cdot \\dfrac{1}{2}}{7} = \\dfrac{1}{7}$" },
            { t: "p", x: "So the acute angle is $\\tan^{-1}\\dfrac{1}{7}$, which is about $8.13^{\\circ}$." },
            { t: "p", x: "Check by separating the lines: the equation factors as $(x - 2y)(x - 3y) = 0$, so the slopes are $\\dfrac{1}{2}$ and $\\dfrac{1}{3}$. The angle formula on those two slopes gives $\\left|\\dfrac{\\frac{1}{3} - \\frac{1}{2}}{1 + \\frac{1}{6}}\\right| = \\dfrac{\\frac{1}{6}}{\\frac{7}{6}} = \\dfrac{1}{7}$. The same." }
          ]
        },
        {
          q: "For the parabola $y^{2} = 8x$, find the focus, the directrix, the length of the latus rectum, and the two ends of the latus rectum.",
          fig: FIG.frame({ minx: -6, maxx: 10, miny: -8, maxy: 8, step: 2, items: [FIG.parabola({ a: 2, tMax: 1.9 }), FIG.dot([2, 0], "#c08a2e"), FIG.text([2, 0], "focus (2, 0)", "#c08a2e", 0.5, -0.9), FIG.dashed([-2, -7], [-2, 7], "#b0392f", "x = −2", [-2, 6.4]), FIG.seg([2, -4], [2, 4], "#0b4f4a"), FIG.text([2, 4], "latus rectum 8", "#0b4f4a", 0.5, -0.9)] }),
          figCap: "Here 4a = 8, so a = 2: focus (2, 0), directrix x = −2, and the latus rectum through the focus has length 8.",
          b: [
            { t: "p", x: "Compare with $y^{2} = 4ax$: $4a = 8$, so $a = 2$, and the parabola opens to the right." },
            { t: "f", x: "$\\text{focus } (2, 0), \\qquad \\text{directrix } x = -2, \\qquad \\text{latus rectum } = 4a = 8$" },
            { t: "p", x: "The latus rectum is the chord through the focus perpendicular to the axis, so its points have $x = 2$:" },
            { t: "f", x: "$y^{2} = 8(2) = 16 \\implies y = \\pm 4$" },
            { t: "p", x: "The ends are $(2, 4)$ and $(2, -4)$, and the distance between them is $8$, which agrees with $4a$." }
          ]
        },
        {
          q: "Find the equation of the parabola with its vertex at the origin and its axis along the $x$-axis, passing through the point $(4, 8)$.",
          fig: FIG.frame({ minx: -6, maxx: 10, miny: -9, maxy: 9, step: 2, items: [FIG.parabola({ a: 4, tMax: 1.5 }), FIG.dot([4, 8], "#c08a2e"), FIG.text([4, 8], "(4, 8)", "#c08a2e", 0, -0.9), FIG.dot([4, 0], "#0b4f4a"), FIG.text([4, 0], "focus (4, 0)", "#0b4f4a", 0, 1.6)] }),
          figCap: "The curve has to pass through (4, 8), which forces 4a = 16: the parabola is y² = 16x with focus (4, 0).",
          b: [
            { t: "p", x: "With the vertex at the origin and the axis along $x$, the parabola is $y^{2} = 4ax$ if it opens to the right, and $y^{2} = -4ax$ if it opens to the left." },
            { t: "p", x: "The point $(4, 8)$ has a positive $x$, so the parabola opens to the right and we use $y^{2} = 4ax$." },
            { t: "f", x: "$8^{2} = 4a(4) \\implies 64 = 16a \\implies a = 4$" },
            { t: "f", x: "$y^{2} = 16x$" },
            { t: "p", x: "Check: $8^{2} = 64$ and $16(4) = 64$. The focus is $(4, 0)$, which happens to be the given point's $x$, and the directrix is $x = -4$." }
          ]
        },
        {
          q: "For the ellipse $25x^{2} + 9y^{2} = 225$, find the centre, the lengths of the axes, the vertices, the foci and the eccentricity.",
          fig: FIG.frame({ minx: -6, maxx: 6, miny: -6, maxy: 6, step: 1, items: [FIG.ellipse({ cx: 0, cy: 0, a: 3, b: 5, dots: [{ p: [0, -4], c: "#c08a2e", t: "focus" }, { p: [0, 4], c: "#c08a2e" }, { p: [0, -5], c: "#0b4f4a" }, { p: [0, 5], c: "#0b4f4a" }, { p: [3, 0], c: "#9fb3ae" }, { p: [-3, 0], c: "#9fb3ae" }] }), FIG.text([0, 5.6], "a = 5, b = 3, c = 4, e = 0.8", "#22302d", 0, 0)] }),
          figCap: "Divided by 225 the ellipse is x²/9 + y²/25 = 1: major axis 10 vertical, minor axis 6, foci (0, ±4), e = 0.8.",
          b: [
            { t: "p", x: "Divide by 225 to put it in standard form:" },
            { t: "f", x: "$\\dfrac{x^{2}}{9} + \\dfrac{y^{2}}{25} = 1$" },
            { t: "p", x: "The larger denominator, 25, is under $y^{2}$, so the major axis is vertical: $b = 5$ (semi-major) and $a = 3$ (semi-minor)." },
            { t: "p", x: "Then $c^{2} = b^{2} - a^{2} = 25 - 9 = 16$, so $c = 4$." },
            { t: "f", x: "$\\text{centre } (0, 0), \\quad \\text{major axis } 10, \\quad \\text{minor axis } 6$" },
            { t: "f", x: "$\\text{vertices } (0, \\pm 5), \\quad \\text{foci } (0, \\pm 4), \\quad e = \\dfrac{c}{b} = \\dfrac{4}{5}$" },
            { t: "p", x: "Check the eccentricity is less than 1, as it must be for an ellipse, and that the foci lie inside the vertices on the major axis: $4 < 5$. Both hold." }
          ]
        }
      ]
    }
  ]
};
