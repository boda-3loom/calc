window.CONTENT.chapters.push({
  id: "ch5",
  num: "Lecture 5",
  title: "Integration",
  en: "Integration",
  summary: "The antiderivative and the standard integrals, then the six methods the course uses: substitution, the trigonometric powers, completing the square, trigonometric substitution, long division and integration by parts, with the tabular shortcut. Then the definite integral, its properties, and the area under a curve.",
  blocks: [
    { t: "h", x: "1) The indefinite integral" },
    {
      t: "p",
      x: "Integration is differentiation backwards. A function $F$ is an antiderivative of $f$ when $F' = f$, and because a constant differentiates to zero, every antiderivative family carries a $+C$."
    },
    { t: "f", x: "$\\displaystyle\\int f(x)\\,dx = F(x) + C \\iff F'(x) = f(x)$" },
    {
      t: "p",
      x: "Two rules cover a lot of ground before any method is needed: the integral of a sum is the sum of the integrals, and a constant factor can be pulled out. That is the same linearity differentiation has."
    },
    {
      t: "ar",
      x: [
        "التكامل هو عكس الاشتقاق: F مشتقتها f تبقى F هي التكامل غير المحدود لـ f، وبنزود +C لأن مشتقة الثابت صفر.",
        "وقبل أي طريقة: تكامل المجموع = مجموع التكاملات، والثابت بيتطلع برة التكامل."
      ]
    },
    { t: "h", x: "2) The standard integrals" },
    {
      t: "table",
      head: ["Integral", "Result", "Integral", "Result"],
      rows: [
        ["$\\displaystyle\\int x^{n}\\,dx$", "$\\dfrac{x^{n+1}}{n+1} + C$", "$\\displaystyle\\int e^{x}\\,dx$", "$e^{x} + C$"],
        ["$\\displaystyle\\int \\dfrac{dx}{x}$", "$\\ln|x| + C$", "$\\displaystyle\\int a^{x}\\,dx$", "$\\dfrac{a^{x}}{\\ln a} + C$"],
        ["$\\displaystyle\\int \\sin x\\,dx$", "$-\\cos x + C$", "$\\displaystyle\\int \\cos x\\,dx$", "$\\sin x + C$"],
        ["$\\displaystyle\\int \\sec^{2}x\\,dx$", "$\\tan x + C$", "$\\displaystyle\\int \\csc^{2}x\\,dx$", "$-\\cot x + C$"],
        ["$\\displaystyle\\int \\sec x\\tan x\\,dx$", "$\\sec x + C$", "$\\displaystyle\\int \\csc x\\cot x\\,dx$", "$-\\csc x + C$"]
      ]
    },
    {
      t: "note",
      x: "The power rule is written for $n \\neq -1$ only. The single missing case $n = -1$ is exactly $\\int \\dfrac{dx}{x} = \\ln|x| + C$, and it is the case that appears most often in the paper."
    },
    { t: "h", x: "3) Substitution" },
    {
      t: "p",
      x: "Substitution undoes the chain rule. Pick $u$ to be the inside function, compute $du = u'\\,dx$, rewrite the whole integral in $u$, integrate, then put the $x$ back. The test for a good choice: the derivative of your $u$ should already be sitting in the integral, up to a constant."
    },
    {
      t: "ex",
      title: "Example 5.1",
      lines: [
        "Find $\\displaystyle\\int 2x\\left(x^{2} + 1\\right)^{3}\\,dx$.",
        "Let $u = x^{2} + 1$, so $du = 2x\\,dx$, which is exactly what is in front.",
        "= $\\displaystyle\\int u^{3}\\,du = \\dfrac{u^{4}}{4} + C$.",
        "= $\\dfrac{\\left(x^{2} + 1\\right)^{4}}{4} + C$."
      ]
    },
    { t: "h", x: "4) Trigonometric powers" },
    {
      t: "p",
      x: "For $\\int \\sin^{m}x\\cos^{n}x\\,dx$ the method depends on the parity. If the power of sine is odd, save one $\\sin x$ for $du$ and convert the rest with $\\cos^{2} = 1 - \\sin^{2}$, then substitute $u = \\cos x$. If the power of cosine is odd, do the mirror image with $u = \\sin x$. If both are even, use the double angle: $\\sin^{2}x = \\dfrac{1 - \\cos 2x}{2}$ and $\\cos^{2}x = \\dfrac{1 + \\cos 2x}{2}$."
    },
    {
      t: "ex",
      title: "Example 5.2",
      lines: [
        "Find $\\displaystyle\\int \\sin^{3}x\\,dx$.",
        "The power of sine is odd, so write $\\sin^{3}x = \\sin x\\left(1 - \\cos^{2}x\\right)$ and let $u = \\cos x$, $du = -\\sin x\\,dx$.",
        "= $-\\displaystyle\\int\\left(1 - u^{2}\\right)du = -u + \\dfrac{u^{3}}{3} + C$.",
        "= $-\\cos x + \\dfrac{\\cos^{3}x}{3} + C$."
      ]
    },
    { t: "h", x: "5) Completing the square" },
    {
      t: "p",
      x: "When the denominator is a quadratic that does not factor, complete the square and the integral turns into a standard inverse-trigonometric form:"
    },
    { t: "f", x: "$\\displaystyle\\int\\dfrac{du}{u^{2} + a^{2}} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{u}{a} + C \\qquad \\int\\dfrac{du}{\\sqrt{a^{2} - u^{2}}} = \\sin^{-1}\\dfrac{u}{a} + C$" },
    {
      t: "ex",
      title: "Example 5.3",
      lines: [
        "Find $\\displaystyle\\int\\dfrac{dx}{x^{2} + 4x + 13}$.",
        "Complete the square: $x^{2} + 4x + 13 = (x + 2)^{2} + 9$.",
        "With $u = x + 2$ and $a = 3$: $\\dfrac{1}{3}\\tan^{-1}\\dfrac{x + 2}{3} + C$."
      ]
    },
    { t: "h", x: "6) Trigonometric substitution" },
    {
      t: "p",
      x: "For a root of a quadratic, the substitution depends on the shape: $\\sqrt{a^{2} - x^{2}}$ takes $x = a\\sin\\theta$, $\\sqrt{a^{2} + x^{2}}$ takes $x = a\\tan\\theta$, and $\\sqrt{x^{2} - a^{2}}$ takes $x = a\\sec\\theta$. The root then collapses by an identity, and the integral becomes trigonometric."
    },
    { t: "h", x: "7) Long division" },
    {
      t: "p",
      x: "When the degree of the top is not smaller than the degree of the bottom, divide first. The quotient is a polynomial you can integrate term by term, and the remainder over the divisor is the part that needs a method."
    },
    {
      t: "ex",
      title: "Example 5.4",
      lines: [
        "Find $\\displaystyle\\int\\dfrac{x^{2}}{x + 1}\\,dx$.",
        "Divide: $\\dfrac{x^{2}}{x + 1} = x - 1 + \\dfrac{1}{x + 1}$.",
        "= $\\dfrac{x^{2}}{2} - x + \\ln|x + 1| + C$."
      ]
    },
    { t: "h", x: "8) Integration by parts" },
    {
      t: "p",
      x: "By parts is the product rule backwards, and it is the method for a product of two different kinds of function, such as a polynomial times an exponential or a logarithm on its own."
    },
    { t: "f", x: "$\\displaystyle\\int u\\,dv = uv - \\int v\\,du$" },
    {
      t: "p",
      x: "Choose $u$ to be the part that gets simpler when differentiated, and $dv$ the part you can integrate. For $\\int x e^{x}\\,dx$ take $u = x$ and $dv = e^{x}dx$, so $du = dx$ and $v = e^{x}$, giving $xe^{x} - e^{x} + C$."
    },
    {
      t: "p",
      x: "When one factor is a polynomial and the other repeats, the tabular method does several rounds at once: differentiate the polynomial down a column until it reaches zero, integrate the other factor down a second column, then multiply diagonally with alternating signs. For $\\int x^{2}e^{x}\\,dx$ that gives $e^{x}\\left(x^{2} - 2x + 2\\right) + C$."
    },
    { t: "h", x: "9) The definite integral" },
    {
      t: "p",
      x: "The definite integral is a number, not a family: it is the signed area between the curve and the $x$-axis from $a$ to $b$, and the fundamental theorem evaluates it with any antiderivative."
    },
    { t: "f", x: "$\\displaystyle\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)$" },
    {
      t: "p",
      x: "The properties that get used: swapping the limits changes the sign, a constant factor comes out, the integral over $[a, b]$ splits at any interior point $c$, and the integral of a sum is the sum. Area below the axis counts negative, so for total area integrate the absolute value or split where the curve crosses."
    },
    {
      t: "ex",
      title: "Example 5.5",
      lines: [
        "Evaluate $\\displaystyle\\int_{1}^{2} x^{2}\\,dx$.",
        "An antiderivative is $\\dfrac{x^{3}}{3}$.",
        "= $\\dfrac{8}{3} - \\dfrac{1}{3} = \\dfrac{7}{3}$."
      ]
    },
    {
      t: "ar",
      x: [
        "التكامل غير المحدود: النتيجة دالة + C. والتكامل المحدود: النتيجة رقم، وبنحسبه بـ F(b) − F(a).",
        "والطرق الستة: التعويض (Substitution) لعكس قاعدة السلسلة، وقوى الدوال المثلثية، وإكمال المربع (Completing Square)، والتعويض المثلثي (Trig Sub)، والقسمة المطولة (Long Division) لما درجة البسط أكبر، والتكامل بالأجزاء (By Parts) لضرب دالتين مختلفين، ومعاه الطريقة الجدولية لما يتكرر.",
        "وقبل أي حاجة: بص على التكامل وشوف أنهي طريقة تناسبه، والاختيار ده نص الحل."
      ]
    }
  ]
});
