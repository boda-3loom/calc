/* Figures for the geometry lectures. Every figure is drawn from the numbers in
   the question it sits next to, in the same colours as the site. */
(function () {
  "use strict";
  var C = {
    axis: "#8a9a95", grid: "#e8e4d8", teal: "#0f766e", deep: "#0b4f4a",
    gold: "#c08a2e", red: "#b0392f", ink: "#22302d", soft: "#9fb3ae"
  };

  function n(v) { return Math.round(v * 1000) / 1000; }

  function frame(o) {
    var minx = o.minx, maxx = o.maxx, miny = o.miny, maxy = o.maxy;
    var TARGET = 2.0;                       // width : height of the drawn area
    var w = maxx - minx, h = maxy - miny;
    if (w / h < TARGET) { var addW = (TARGET * h - w) / 2; minx -= addW; maxx += addW; w = maxx - minx; }
    else { var addH = (w / TARGET - h) / 2; miny -= addH; maxy += addH; h = maxy - miny; }
    var s = Math.min(w, h);
    var sw = n(h / 230);          // stroke width in user units
    var fs = n(h / 26);           // label size
    var fts = n(h / 40);          // tick number size
    var p = [];
    p.push('<svg viewBox="' + n(minx) + ' ' + n(-maxy) + ' ' + n(w) + ' ' + n(h) + '" role="img" preserveAspectRatio="xMidYMid meet">');
    p.push('<rect x="' + n(minx) + '" y="' + n(-maxy) + '" width="' + n(w) + '" height="' + n(h) + '" fill="#fbfaf5"/>');

    var step = o.step || Math.max(1, Math.round(s / 12));
    if (o.grid !== false) {
      for (var gx = Math.ceil(minx / step) * step; gx <= maxx; gx += step) {
        p.push('<line x1="' + n(gx) + '" y1="' + n(-maxy) + '" x2="' + n(gx) + '" y2="' + n(-miny) + '" stroke="' + C.grid + '" stroke-width="' + n(sw * 0.7) + '"/>');
      }
      for (var gy = Math.ceil(miny / step) * step; gy <= maxy; gy += step) {
        p.push('<line x1="' + n(minx) + '" y1="' + n(-gy) + '" x2="' + n(maxx) + '" y2="' + n(-gy) + '" stroke="' + C.grid + '" stroke-width="' + n(sw * 0.7) + '"/>');
      }
    }
    // axes, with a few numbers on them
    if (miny <= 0 && maxy >= 0) {
      p.push('<line x1="' + n(minx) + '" y1="0" x2="' + n(maxx) + '" y2="0" stroke="' + C.axis + '" stroke-width="' + n(sw * 1.2) + '"/>');
      p.push('<text x="' + n(maxx - s * 0.02) + '" y="' + n(-h * 0.02) + '" font-size="' + fs + '" fill="' + C.axis + '" text-anchor="end" font-style="italic">x</text>');
      for (var tx = Math.ceil(minx / step) * step; tx <= maxx; tx += step) {
        if (Math.abs(tx) < 1e-9 || Math.abs(tx) > s * 1.6) continue;
        p.push('<text x="' + n(tx) + '" y="' + n(fts * 1.5) + '" font-size="' + fts + '" fill="' + C.soft + '" text-anchor="middle">' + n(tx) + '</text>');
      }
    }
    if (minx <= 0 && maxx >= 0) {
      p.push('<line x1="0" y1="' + n(-maxy) + '" x2="0" y2="' + n(-miny) + '" stroke="' + C.axis + '" stroke-width="' + n(sw * 1.2) + '"/>');
      p.push('<text x="' + n(-fts * 0.6) + '" y="' + n(-maxy + fs) + '" font-size="' + fs + '" fill="' + C.axis + '" text-anchor="end" font-style="italic">y</text>');
      for (var ty = Math.ceil(miny / step) * step; ty <= maxy; ty += step) {
        if (Math.abs(ty) < 1e-9 || Math.abs(ty) > s * 1.6) continue;
        p.push('<text x="' + n(-fts * 0.6) + '" y="' + n(-ty + fts * 0.5) + '" font-size="' + fts + '" fill="' + C.soft + '" text-anchor="end">' + n(ty) + '</text>');
      }
    }
    (o.items || []).forEach(function (it) { p.push(it(s, sw, fs)); });
    p.push("</svg>");
    return p.join("");
  }

  function clipSeg(m, b, minx, maxx) {
    // the visible piece of y = mx + b between minx and maxx
    return [minx, m * minx + b, maxx, m * maxx + b];
  }

  var F = {};

  F.frame = frame;
  F.stroke = function (s) { return n(Math.min(s, 12) / 190); };

  /* a straight line y = mx + b, with an optional slope triangle */
  F.line = function (o) {
    return function (s, sw, fs) {
      var a = clipSeg(o.m, o.b, o.minx, o.maxx);
      var out = '<line x1="' + n(a[0]) + '" y1="' + n(-a[1]) + '" x2="' + n(a[2]) + '" y2="' + n(-a[3]) + '" stroke="' + C.teal + '" stroke-width="' + n(sw * 2) + '" stroke-linecap="round"/>';
      if (o.from != null && o.to != null) {
        var x1 = o.from[0], y1 = o.from[1], x2 = o.to[0], y2 = o.to[1];
        out += '<line x1="' + n(x1) + '" y1="' + n(-y1) + '" x2="' + n(x2) + '" y2="' + n(-y2) + '" stroke="' + C.teal + '" stroke-width="' + n(sw * 2) + '" stroke-linecap="round"/>';
        out += '<line x1="' + n(x1) + '" y1="' + n(-y1) + '" x2="' + n(x2) + '" y2="' + n(-y1) + '" stroke="' + C.gold + '" stroke-width="' + n(sw) + '" stroke-dasharray="' + n(sw * 3) + ' ' + n(sw * 2) + '"/>';
        out += '<line x1="' + n(x2) + '" y1="' + n(-y1) + '" x2="' + n(x2) + '" y2="' + n(-y2) + '" stroke="' + C.gold + '" stroke-width="' + n(sw) + '" stroke-dasharray="' + n(sw * 3) + ' ' + n(sw * 2) + '"/>';
        out += F.dot([x1, y1], C.teal)(s, sw, fs) + F.dot([x2, y2], C.teal)(s, sw, fs);
        out += F.text([(x1 + x2) / 2, y1], "run", C.gold, 0.5, 1.4)(s, sw, fs);
        out += F.text([x2 + (o.minx < 0 ? 0.12 : 0.12), (y1 + y2) / 2], "rise", C.gold, 0, 0)(s, sw, fs);
      }
      return out;
    };
  };

  F.pair = function (o) {
    return function (s, sw, fs) {
      return o.lines.map(function (L) {
        var a = clipSeg(L.m, 0, o.minx, o.maxx);
        return '<line x1="' + n(a[0]) + '" y1="' + n(-a[1]) + '" x2="' + n(a[2]) + '" y2="' + n(-a[3]) + '" stroke="' + (L.c || C.teal) + '" stroke-width="' + n(sw * 2) + '" stroke-linecap="round"/>';
      }).join("");
    };
  };

  F.circle = function (o) {
    return function (s, sw, fs) {
      var out = '<circle cx="' + n(o.cx) + '" cy="' + n(-o.cy) + '" r="' + n(o.r) + '" fill="' + C.teal + '" fill-opacity="0.05" stroke="' + C.teal + '" stroke-width="' + n(sw * 2) + '"/>';
      if (o.centre !== false) {
        out += F.dot([o.cx, o.cy], C.deep)(s, sw, fs);
        out += F.text([o.cx, o.cy], o.centreLabel || "centre", C.deep, 0.5, 1.2)(s, sw, fs);
      }
      if (o.radiusTo) {
        out += '<line x1="' + n(o.cx) + '" y1="' + n(-o.cy) + '" x2="' + n(o.radiusTo[0]) + '" y2="' + n(-o.radiusTo[1]) + '" stroke="' + C.gold + '" stroke-width="' + n(sw * 1.3) + '" stroke-dasharray="' + n(sw * 3.5) + ' ' + n(sw * 2.5) + '"/>';
        out += F.dot(o.radiusTo, C.gold)(s, sw, fs);
        if (o.radiusLabel) {
          var dxr = o.radiusTo[0] - o.cx, dyr = o.radiusTo[1] - o.cy, lenr = Math.sqrt(dxr * dxr + dyr * dyr) || 1;
          var mx = (o.cx + o.radiusTo[0]) / 2 - (dyr / lenr) * (s * 0.05);
          var my = (o.cy + o.radiusTo[1]) / 2 + (dxr / lenr) * (s * 0.05);
          out += F.text([mx, my], o.radiusLabel, C.gold, 0.5, 0)(s, sw, fs);
        }
      }
      return out;
    };
  };

  F.ellipse = function (o) {
    return function (s, sw, fs) {
      var out = '<ellipse cx="' + n(o.cx) + '" cy="' + n(-o.cy) + '" rx="' + n(o.a) + '" ry="' + n(o.b) + '" fill="' + C.teal + '" fill-opacity="0.05" stroke="' + C.teal + '" stroke-width="' + n(sw * 2) + '"/>';
      (o.dots || []).forEach(function (d) { out += F.dot(d.p, d.c || C.gold)(s, sw, fs); if (d.t) out += F.text(d.p, d.t, d.c || C.gold, 0.5, -0.7)(s, sw, fs); });
      return out;
    };
  };

  /* y^2 = 4ax (or x^2 = 4ay), drawn from a to the edge of the frame */
  F.parabola = function (o) {
    return function (s, sw, fs) {
      var a = o.a, tMax = o.tMax || 3.2, pts = [], i, t, x, y;
      for (i = -40; i <= 40; i++) {
        t = (i / 40) * tMax;
        if (o.vertical) { x = 2 * a * t; y = a * t * t; }
        else { x = a * t * t; y = 2 * a * t; }
        if (o.flipX) x = -x;
        if (o.flipY) y = -y;
        if (o.shift) { x += o.shift[0]; y += o.shift[1]; }
        pts.push(n(x) + "," + n(-y));
      }
      var out = '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + C.teal + '" stroke-width="' + n(sw * 2) + '" stroke-linecap="round"/>';
      return out;
    };
  };

  F.dot = function (p, col) {
    return function (s, sw, fs) {
      return '<circle cx="' + n(p[0]) + '" cy="' + n(-p[1]) + '" r="' + n(sw * 2.4) + '" fill="' + (col || C.gold) + '"/>';
    };
  };

  F.text = function (p, txt, col, anchor, dy) {
    return function (s, sw, fs) {
      var a = anchor === 0 ? "start" : anchor === 1 ? "end" : "middle";
      return '<text x="' + n(p[0]) + '" y="' + n(-p[1] + (dy == null ? 0 : dy) * fs) + '" font-size="' + n(fs) + '" fill="' + (col || C.ink) + '" text-anchor="' + a + '" font-family="Inter, sans-serif">' + txt + "</text>";
    };
  };

  F.dashed = function (p1, p2, col, label, labelAt) {
    return function (s, sw, fs) {
      var out = '<line x1="' + n(p1[0]) + '" y1="' + n(-p1[1]) + '" x2="' + n(p2[0]) + '" y2="' + n(-p2[1]) + '" stroke="' + (col || C.gold) + '" stroke-width="' + n(sw * 1.3) + '" stroke-dasharray="' + n(sw * 3.5) + ' ' + n(sw * 2.5) + '"/>';
      if (label) out += F.text(labelAt || [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2], label, col || C.gold, 0.5, -0.6)(s, sw, fs);
      return out;
    };
  };

  F.seg = function (p1, p2, col) {
    return function (s, sw, fs) {
      return '<line x1="' + n(p1[0]) + '" y1="' + n(-p1[1]) + '" x2="' + n(p2[0]) + '" y2="' + n(-p2[1]) + '" stroke="' + (col || C.teal) + '" stroke-width="' + n(sw * 1.6) + '" stroke-linecap="round"/>';
    };
  };

  F.raw = function (fn) { return fn; };

  window.FIG = F;
})();
