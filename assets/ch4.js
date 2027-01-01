window.CONTENT.chapters.push({
  id: "ch4",
  num: "Lecture 4",
  title: "Differentiation",
  en: "Differentiation",
  summary: "The derivative from first principles, the rules that follow from it, the derivatives of the trigonometric, exponential and logarithmic functions, the chain rule, implicit differentiation, parametric curves, logarithmic differentiation and the higher derivatives.",
  blocks: [
    { t: "h", x: "1) The derivative" },
    {
      t: "p",
      x: "The derivative of $f$ at $x$ is the slope of the tangent to the graph there, and it is defined as a limit. Everything else in this lecture is a shortcut for that limit."
    },
    { t: "f", x: "$f'(x) = \\lim\\limits_{h \\to 0}\\dfrac{f(x + h) - f(x)}{h}$" },
    {
      t: "p",
      x: "The other notations are all the same object: $f'(x)$, $\\dfrac{dy}{dx}$, $y'$ and $D_{x}y$. The derivative exists only when that limit exists, which is why $|x|$ at zero and $\\sqrt[3]{x}$ at zero have no derivative: the limit is different from the two sides, or infinite."
    },
    {
      t: "ar",
      x: [
        "الاشتقاق هو ميل المماس للرسم عند نقطة، وتعريفه نهاية: (f(x + h) − f(x)) ÷ h لما h تقرب من الصفر. وكل قواعد الاشتقاق اللي جاية هي اختصارات لهذه النهاية.",
        "والرموز f′(x) و dy/dx و y′ كلها نفس الحاجة. والاشتقاق مش موجود لما النهاية مش موجودة، زي |x| عند الصفر."
      ]
    },
    { t: "h", x: "2) The basic rules" },
    {
      t: "table",
      head: ["Rule", "Formula", "Example"],
      rows: [
        ["Constant", "$(c)' = 0$", "$(7)' = 0$"],
        ["Power", "$(x^{n})' = n\\,x^{n-1}$", "$(x^{5})' = 5x^{4}$"],
        ["Constant multiple", "$(cu)' = c\\,u'$", "$(3x^{2})' = 6x$"],
        ["Sum and difference", "$(u \\pm v)' = u' \\pm v'$", "$(x^{2} + x)' = 2x + 1$"],
        ["Product", "$(uv)' = u'v + uv'$", "$(x^{2}\\sin x)' = 2x\\sin x + x^{2}\\cos x$"],
        ["Quotient", "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^{2}}$", "$\\left(\\dfrac{x}{x + 1}\\right)' = \\dfrac{1}{(x + 1)^{2}}$"],
        ["Chain", "$\\dfrac{d}{dx}f(g(x)) = f'(g(x))\\,g'(x)$", "$(\\sin 3x)' = 3\\cos 3x$"]
      ]
    },
    {
      t: "ex",
      title: "Example 4.1",
      lines: [
        "Differentiate $f(x) = x^{3} - 3x + 1$ from the definition.",
        "= $f'(x) = \\lim\\limits_{h \\to 0}\\dfrac{(x + h)^{3} - 3(x + h) + 1 - \\left(x^{3} - 3x + 1\\right)}{h}$.",
        "Expand the cube: $(x + h)^{3} = x^{3} + 3x^{2}h + 3xh^{2} + h^{3}$. After subtracting, the terms without $h$ cancel.",
        "= $\\lim\\limits_{h \\to 0}\\dfrac{3x^{2}h + 3xh^{2} + h^{3} - 3h}{h} = \\lim\\limits_{h \\to 0}\\left(3x^{2} + 3xh + h^{2} - 3\\right)$.",
        "= $3x^{2} - 3$, which is what the power rule gives directly."
      ]
    },
    { t: "h", x: "3) The derivatives you have to know" },
    {
      t: "table",
      head: ["Function", "Derivative", "Function", "Derivative"],
      rows: [
        ["$\\sin x$", "$\\cos x$", "$e^{x}$", "$e^{x}$"],
        ["$\\cos x$", "$-\\sin x$", "$a^{x}$", "$a^{x}\\ln a$"],
        ["$\\tan x$", "$\\sec^{2}x$", "$\\ln x$", "$\\dfrac{1}{x}$"],
        ["$\\cot x$", "$-\\csc^{2}x$", "$\\log_{a}x$", "$\\dfrac{1}{x\\ln a}$"],
        ["$\\sec x$", "$\\sec x\\tan x$", "$\\ln|x|$", "$\\dfrac{1}{x}$"],
        ["$\\csc x$", "$-\\csc x\\cot x$", "$\\sqrt{x}$", "$\\dfrac{1}{2\\sqrt{x}}$"]
      ]
    },
    {
      t: "p",
      x: "With the chain rule each of these becomes a family. $\\dfrac{d}{dx}\\sin u = \\cos u \\cdot u'$, $\\dfrac{d}{dx}e^{u} = e^{u}u'$, $\\dfrac{d}{dx}\\ln u = \\dfrac{u'}{u}$, and $\\dfrac{d}{dx}u^{n} = n\\,u^{n-1}u'$ for any differentiable $u$."
    },
    {
      t: "ex",
      title: "Example 4.2",
      lines: [
        "Differentiate $y = \\sin(3x^{2} + 1)$.",
        "The outside is sine and the inside is $3x^{2} + 1$:",
        "= $y' = \\cos(3x^{2} + 1) \\cdot 6x = 6x\\cos(3x^{2} + 1)$."
      ]
    },
    { t: "h", x: "4) Logarithmic differentiation" },
    {
      t: "p",
      x: "When the variable sits in the exponent, or the function is a long product of powers, take $\\ln$ of both sides first, use the log rules to turn powers into factors, then differentiate implicitly. For $y = x^{x}$ this gives $\\ln y = x\\ln x$, so $\\dfrac{y'}{y} = \\ln x + 1$ and $y' = x^{x}(\\ln x + 1)$."
    },
    { t: "h", x: "5) Implicit differentiation" },
    {
      t: "p",
      x: "When $y$ is not given as a formula in $x$, differentiate both sides of the equation with respect to $x$, treating $y$ as a function of $x$ and using the chain rule on it, then solve for $\\dfrac{dy}{dx}$."
    },
    {
      t: "ex",
      title: "Example 4.3",
      lines: [
        "Find $\\dfrac{dy}{dx}$ for $x^{2} + y^{2} = 25$.",
        "Differentiate both sides: $2x + 2y\\dfrac{dy}{dx} = 0$.",
        "= $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$.",
        "At the point $(3, 4)$ the slope is $-\\dfrac{3}{4}$, which is the tangent to the circle there."
      ]
    },
    { t: "h", x: "6) Parametric differentiation" },
    {
      t: "p",
      x: "When $x$ and $y$ are both given in terms of a third variable $t$, the chain rule gives the slope directly:"
    },
    { t: "f", x: "$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt} \\qquad \\dfrac{d^{2}y}{dx^{2}} = \\dfrac{\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)}{dx/dt}$" },
    {
      t: "ex",
      title: "Example 4.4",
      lines: [
        "For $x = t^{2}$, $y = t^{3}$, find $\\dfrac{dy}{dx}$.",
        "= $\\dfrac{dx}{dt} = 2t$ and $\\dfrac{dy}{dt} = 3t^{2}$.",
        "= $\\dfrac{dy}{dx} = \\dfrac{3t^{2}}{2t} = \\dfrac{3t}{2}$."
      ]
    },
    { t: "h", x: "7) Higher derivatives" },
    {
      t: "p",
      x: "The second derivative is the derivative of the derivative, written $y''$ or $\\dfrac{d^{2}y}{dx^{2}}$, and it measures how the slope itself is changing. The prove-that questions usually go this way: differentiate twice, then substitute into the identity they gave you."
    },
    {
      t: "ex",
      title: "Example 4.5",
      lines: [
        "If $y = x^{4}$, show that $y'' - 12x^{2} = 0$.",
        "= $y' = 4x^{3}$ and $y'' = 12x^{2}$.",
        "= $y'' - 12x^{2} = 12x^{2} - 12x^{2} = 0$."
      ]
    },
    {
      t: "note",
      x: "The chain rule is where most marks are lost: differentiate the outside, leave the inside exactly as it is, then multiply by the derivative of the inside. Writing the inside in brackets until the last line prevents most of the slips."
    },
    {
      t: "ar",
      x: [
        "القواعد الأساسية: المشتقة النونية للقوة، والجمع، والضرب، والقسمة، وقاعدة السلسلة (Chain Rule). وجدول المشتقات لازم يكون محفوظ: sin و cos و tan، و e^x و a^x، و ln x و log_a x.",
        "والاشتقاق الضمني (Implicit) بنشتق الطرفين بالنسبة لـ x وبنعامل y كدالة في x، وبعدها نحل بالنسبة لـ dy/dx. والاشتقاق البارامتري (Parametric): dy/dx = (dy/dt) ÷ (dx/dt).",
        "والمشتقة التانية (y″) هي مشتقة المشتقة، وأسئلة «أثبت أن» بتحل باشتقاق مرتين والتعويض في المتطابقة."
      ]
    }
  ]
});
