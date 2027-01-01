/* The two parts of the course, and the lectures inside each.
   Content lives in ch1..ch10.js and quizzes.js; this file only says which
   part of them opens where. */
window.STRUCTURE = {
  "sections": [
    {
      "id": "calc",
      "en": "Calculus",
      "ar": "كالكولس ١",
      "lede": "The calculus half of M101: functions and their domains, limits, continuity, differentiation and integration, with the rules, the worked examples and the questions on each.",
      "topics": [
        {
          "id": "c-func",
          "en": "Functions",
          "ar": "الدوال",
          "intro": "What a function is, how to find the domain and the range without guessing, the types of functions the course uses, and the properties that get asked about: increasing and decreasing, even and odd, one-to-one, the inverse, and the composition of two functions.",
          "parts": [{ "ch": "ch1", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch1", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        },
        {
          "id": "c-limits",
          "en": "Limits",
          "ar": "النهايات",
          "intro": "The limit of a function, the indeterminate forms, and the methods that clear them: factoring, rationalising, the conjugate, dividing by the highest power, and the trigonometric and exponential limits. Then one-sided limits and the limits at infinity.",
          "parts": [{ "ch": "ch2", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch2", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        },
        {
          "id": "c-cont",
          "en": "Continuity",
          "ar": "الاتصال",
          "intro": "What it means for a function to be continuous at a point and on an interval, the three conditions, the types of discontinuity, and how continuity is used to decide whether a function has a root in an interval.",
          "parts": [{ "ch": "ch3", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch3", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        },
        {
          "id": "c-diff",
          "en": "Differentiation",
          "ar": "الاشتقاق",
          "intro": "The derivative as a limit and as a slope, the rules that follow from it, the derivatives of the trigonometric, exponential and logarithmic functions, the chain rule, implicit differentiation and the higher derivatives.",
          "parts": [{ "ch": "ch4", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch4", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        },
        {
          "id": "c-int",
          "en": "Integration",
          "ar": "التكامل",
          "intro": "The antiderivative, the standard integrals, and the six methods the course uses: substitution, the trigonometric powers, completing the square, trigonometric substitution, long division, and integration by parts. Then the definite integral and the area under a curve.",
          "parts": [{ "ch": "ch5", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch5", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        }
      ]
    },
    {
      "id": "geo",
      "en": "Geometry",
      "ar": "الهندسة",
      "lede": "The analytical geometry half of M101: coordinates and the straight line, the pair of lines, the circle, the parabola and the ellipse, each with its equations, its properties and its questions.",
      "topics": [
        {
          "id": "g-lines",
          "en": "Straight lines",
          "ar": "المستقيمات",
          "intro": "Coordinates, the distance between two points, the division of a segment and the midpoint, the slope, every form of the equation of a line, the angle between two lines, the distance from a point to a line, and the conditions for parallel and perpendicular lines.",
          "parts": [{ "ch": "ch6", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch6", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        },
        {
          "id": "g-pair",
          "en": "Pair of lines",
          "ar": "زوج المستقيمات",
          "intro": "The homogeneous equation of the second degree and the pair of lines it represents, the angle between them, the condition for them to be perpendicular or coincident, and the equation of the pair of lines through a given point.",
          "parts": [{ "ch": "ch7", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch7", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        },
        {
          "id": "g-circle",
          "en": "The circle",
          "ar": "الدائرة",
          "intro": "The equation of a circle in both forms, its centre and radius, the tangent and the normal at a point, the condition for a line to touch a circle, and the condition for two circles to be orthogonal.",
          "parts": [{ "ch": "ch8", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch8", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        },
        {
          "id": "g-parabola",
          "en": "The parabola",
          "ar": "القطع المكافئ",
          "intro": "The definition of the parabola, its standard equations in the four openings, the vertex, the focus, the directrix and the latus rectum, and how to find all of them from the equation.",
          "parts": [{ "ch": "ch9", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch9", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        },
        {
          "id": "g-ellipse",
          "en": "The ellipse",
          "ar": "القطع الناقص",
          "intro": "The definition of the ellipse, its standard equation, the centre, the vertices, the foci, the major and minor axes, the eccentricity, and the shifted ellipse whose centre is not the origin.",
          "parts": [{ "ch": "ch10", "from": 0, "to": 999 }],
          "quiz": [{ "ch": "ch10", "qs": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }]
        }
      ]
    }
  ],
  "chapterSection": { "ch1": "calc", "ch2": "calc", "ch3": "calc", "ch4": "calc", "ch5": "calc", "ch6": "geo", "ch7": "geo", "ch8": "geo", "ch9": "geo", "ch10": "geo", "calc": "calc", "geo": "geo" }
};
