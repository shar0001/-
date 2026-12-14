/**********************************************************************
 * PolyTrace.jsx  v1
 * --------------------------------------------------------------------
 * 映像を「ローポリ三角形」に変換する After Effects スクリプト。
 * 市販プラグイン Polytrace（Cinema Spice / Element Supply）と同系統の
 * 「アルゴリズム三角形分割」ルックを、プラグインなし・スクリプトだけで作る。
 *
 * しくみ:
 *  1. 解析    … 一時テキストレイヤーのエクスプレッションで sampleImage を
 *               グリッド状に回し、元映像の輝度マップを1回で取得
 *  2. 点配置  … Sobel でエッジ強度を出し、エッジに点が集まるよう重み付け
 *               ＋最小距離(ポアソン風)で間引き。画面の四辺・四隅にも点を置く
 *  3. 三角分割 … Bowyer-Watson 法のドロネー三角形分割
 *  4. 生成    … 三角形ごとのシェイプ（塗り）＋エッジの線（ワイヤー）
 *               塗り色は三角形の中心を sampleImage で毎フレーム取得
 *               → 映像が動けば色も追従する
 *  5. 再分割  … 「N フレームごとに再分割」で、時間ごとに三角形の形も
 *               作り直す（カクカク切り替わる MV 風の表現）
 *
 * 使い方:
 *  - コンプ内の元映像レイヤーを 1 つ選択 → ファイル > スクリプト >
 *    スクリプトファイルを実行 → PolyTrace.jsx
 *  - 生成後は「PolyTrace Controls」ヌルのエフェクトで見た目を調整
 **********************************************************************/

(function PolyTrace(thisObj) {

    var SCRIPT_NAME = "PolyTrace";

    // =================================================================
    // 既定値
    // =================================================================
    var DEF = {
        points:      400,   // 内部の点の数（三角形はおよそ 2 倍）
        edgeBias:    75,    // 0-100: エッジに点を集める強さ
        gridCols:    96,    // 解析グリッドの横分割数
        animate:     true,  // 頂点をエクスプレッション化（揺れ・隙間補正が後から効く）
        retriEvery:  0,     // N フレームごとに再分割（0 = 現在フレームで 1 回だけ）
        seed:        1,
        mode:        2      // 0 = 塗りのみ, 1 = 線のみ, 2 = 塗り + 線
    };

    // =================================================================
    // 乱数（Park–Miller、ExtendScript の倍精度で安全）
    // =================================================================
    function RNG(seed) {
        var s = Math.floor(Math.abs(seed)) % 2147483647;
        if (s <= 0) s = 1;
        this.next = function () {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    }

    // =================================================================
    // 1. 解析: 輝度グリッドを取得
    // =================================================================
    function analyzeLuma(comp, src, cols, rows, t) {
        var tl = comp.layers.addText("PT_ANALYZE");
        tl.enabled = false;
        var srcName = src.name;
        var expr = [
            'var L = thisComp.layer(' + quote(srcName) + ');',
            'var cols = ' + cols + ', rows = ' + rows + ';',
            'var W = thisComp.width, H = thisComp.height;',
            'var cw = W / cols, ch = H / rows, t = time, s = "";',
            'for (var j = 0; j < rows; j++) {',
            '  for (var i = 0; i < cols; i++) {',
            '    var p = L.fromComp([(i + 0.5) * cw, (j + 0.5) * ch], t);',
            '    var c = L.sampleImage(p, [cw / 2, ch / 2], true, t);',
            '    var l = Math.round((0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) * c[3] * 255);',
            '    l = Math.max(0, Math.min(255, l));',
            '    s += (l < 16 ? "0" : "") + l.toString(16);',
            '  }',
            '}',
            's;'
        ].join("\n");

        var stProp = tl.property("ADBE Text Properties").property("ADBE Text Document");
        var out = null;
        try {
            stProp.expression = expr;
            var v = stProp.valueAtTime(t, false);
            var str = (v && v.text !== undefined) ? v.text : String(v);
            if (str.length >= cols * rows * 2) {
                out = [];
                for (var k = 0; k < cols * rows; k++) {
                    out.push(parseInt(str.substr(k * 2, 2), 16) / 255);
                }
            }
        } catch (e) {
            out = null;
        }
        tl.remove();
        return out;
    }

    // =================================================================
    // 2. 点配置
    // =================================================================
    function placePoints(W, H, luma, cols, rows, n, bias, rng) {
        var cw = W / cols, ch = H / rows;
        var weights = [], i, j, k;

        // Sobel エッジ強度
        var emax = 0, edge = [];
        function L(x, y) {
            x = Math.max(0, Math.min(cols - 1, x));
            y = Math.max(0, Math.min(rows - 1, y));
            return luma ? luma[y * cols + x] : 0;
        }
        for (j = 0; j < rows; j++) {
            for (i = 0; i < cols; i++) {
                var gx = -L(i-1,j-1) - 2*L(i-1,j) - L(i-1,j+1) + L(i+1,j-1) + 2*L(i+1,j) + L(i+1,j+1);
                var gy = -L(i-1,j-1) - 2*L(i,j-1) - L(i+1,j-1) + L(i-1,j+1) + 2*L(i,j+1) + L(i+1,j+1);
                var e = Math.sqrt(gx * gx + gy * gy);
                edge.push(e);
                if (e > emax) emax = e;
            }
        }
        var b = luma ? bias / 100 : 0;
        var total = 0, cdf = [];
        for (k = 0; k < edge.length; k++) {
            var en = emax > 0 ? edge[k] / emax : 0;
            var w = (1 - b) + b * Math.pow(en, 0.8) * 6;
            total += w;
            cdf.push(total);
        }

        var pts = [];   // {x, y, mx, my}  mx/my = 揺れの許可（四辺は辺方向のみ）
        var step = Math.sqrt(W * H / n);

        // 四隅
        pts.push({x: 0, y: 0, mx: 0, my: 0});
        pts.push({x: W, y: 0, mx: 0, my: 0});
        pts.push({x: W, y: H, mx: 0, my: 0});
        pts.push({x: 0, y: H, mx: 0, my: 0});
        // 四辺
        var nx = Math.max(1, Math.round(W / (step * 1.3)));
        var ny = Math.max(1, Math.round(H / (step * 1.3)));
        for (i = 1; i < nx; i++) {
            var bx = W * i / nx + (rng.next() - 0.5) * step * 0.4;
            pts.push({x: bx, y: 0, mx: 1, my: 0});
            bx = W * i / nx + (rng.next() - 0.5) * step * 0.4;
            pts.push({x: bx, y: H, mx: 1, my: 0});
        }
        for (j = 1; j < ny; j++) {
            var by = H * j / ny + (rng.next() - 0.5) * step * 0.4;
            pts.push({x: 0, y: by, mx: 0, my: 1});
            by = H * j / ny + (rng.next() - 0.5) * step * 0.4;
            pts.push({x: W, y: by, mx: 0, my: 1});
        }

        // 最小距離チェック用ハッシュ
        var minD = step * 0.35;
        var hs = minD, hcols = Math.ceil(W / hs) + 1, hash = {};
        function key(x, y) { return Math.floor(x / hs) + "_" + Math.floor(y / hs); }
        function ok(x, y) {
            var cx = Math.floor(x / hs), cy = Math.floor(y / hs);
            for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
                var bucket = hash[(cx + dx) + "_" + (cy + dy)];
                if (!bucket) continue;
                for (var q = 0; q < bucket.length; q++) {
                    var ddx = bucket[q].x - x, ddy = bucket[q].y - y;
                    if (ddx * ddx + ddy * ddy < minD * minD) return false;
                }
            }
            return true;
        }
        function add(p) {
            var kk = key(p.x, p.y);
            if (!hash[kk]) hash[kk] = [];
            hash[kk].push(p);
            pts.push(p);
        }
        for (k = 0; k < pts.length; k++) {
            var kk0 = key(pts[k].x, pts[k].y);
            if (!hash[kk0]) hash[kk0] = [];
            hash[kk0].push(pts[k]);
        }

        var placed = 0, tries = 0, margin = minD * 0.6;
        while (placed < n && tries < n * 40) {
            tries++;
            // CDF から重み付きでセルを選ぶ（二分探索）
            var r = rng.next() * total, lo = 0, hi = cdf.length - 1;
            while (lo < hi) {
                var mid = (lo + hi) >> 1;
                if (cdf[mid] < r) lo = mid + 1; else hi = mid;
            }
            var ci = lo % cols, cj = Math.floor(lo / cols);
            var x = (ci + rng.next()) * cw, y = (cj + rng.next()) * ch;
            if (x < margin || y < margin || x > W - margin || y > H - margin) continue;
            if (!ok(x, y)) continue;
            add({x: x, y: y, mx: 1, my: 1});
            placed++;
        }
        return pts;
    }

    // =================================================================
    // 3. ドロネー三角形分割 (Bowyer-Watson)
    // =================================================================
    function delaunay(pts, W, H) {
        var P = [], i;
        for (i = 0; i < pts.length; i++) P.push([pts[i].x, pts[i].y]);
        var M = Math.max(W, H) * 20;
        var n = P.length;
        P.push([-M, -M]); P.push([W / 2, M * 2]); P.push([M * 2, -M]);

        function tri(a, b, c) {
            var ax = P[a][0], ay = P[a][1], bx = P[b][0], by = P[b][1], cx = P[c][0], cy = P[c][1];
            var d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
            if (Math.abs(d) < 1e-9) d = 1e-9;
            var a2 = ax * ax + ay * ay, b2 = bx * bx + by * by, c2 = cx * cx + cy * cy;
            var ux = (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d;
            var uy = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d;
            var dx = ax - ux, dy = ay - uy;
            return {a: a, b: b, c: c, x: ux, y: uy, r2: dx * dx + dy * dy};
        }

        var tris = [tri(n, n + 1, n + 2)];
        for (i = 0; i < n; i++) {
            var px = P[i][0], py = P[i][1];
            var keep = [], edges = {}, order = [];
            for (var t = 0; t < tris.length; t++) {
                var T = tris[t], dx = px - T.x, dy = py - T.y;
                if (dx * dx + dy * dy < T.r2) {
                    var es = [[T.a, T.b], [T.b, T.c], [T.c, T.a]];
                    for (var e = 0; e < 3; e++) {
                        var u = es[e][0], v = es[e][1];
                        var k = u < v ? u + "_" + v : v + "_" + u;
                        if (edges[k]) edges[k].count++;
                        else { edges[k] = {u: u, v: v, count: 1}; order.push(k); }
                    }
                } else keep.push(T);
            }
            for (var o = 0; o < order.length; o++) {
                var E = edges[order[o]];
                if (E.count === 1) keep.push(tri(E.u, E.v, i));
            }
            tris = keep;
        }

        var out = [];
        for (i = 0; i < tris.length; i++) {
            var T2 = tris[i];
            if (T2.a >= n || T2.b >= n || T2.c >= n) continue;
            var A = P[T2.a], B = P[T2.b], C = P[T2.c];
            var area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2;
            if (area < 0.5) continue;
            out.push([T2.a, T2.b, T2.c]);
        }
        return out;
    }

    // =================================================================
    // ヘルパー
    // =================================================================
    function quote(s) { return '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"'; }
    function r2(v) { return Math.round(v * 100) / 100; }

    function addSlider(layer, name, val) {
        var fx = layer.property("ADBE Effect Parade").addProperty("ADBE Slider Control");
        fx.name = name; fx.property(1).setValue(val); return fx;
    }
    function addCheckbox(layer, name, val) {
        var fx = layer.property("ADBE Effect Parade").addProperty("ADBE Checkbox Control");
        fx.name = name; fx.property(1).setValue(val ? 1 : 0); return fx;
    }
    function addColor(layer, name, val) {
        var fx = layer.property("ADBE Effect Parade").addProperty("ADBE Color Control");
        fx.name = name; fx.property(1).setValue(val); return fx;
    }

    function uniqueName(comp, base) {
        var name = base, n = 2;
        function exists(nm) {
            for (var i = 1; i <= comp.numLayers; i++) if (comp.layer(i).name === nm) return true;
            return false;
        }
        while (exists(name)) name = base + " " + (n++);
        return name;
    }

    // 頂点エクスプレッション用の関数定義（揺れ。四辺の点は辺方向にしか動かない）
    function vtxFuncSrc(ctrl) {
        return [
            'var C = thisComp.layer(' + quote(ctrl) + ');',
            'var A = C.effect("Wobble")(1), F = C.effect("Wobble Speed")(1);',
            'function v(i, x, y, mx, my) {',
            '  return [x + mx * A * noise([i * 7.13, time * F, 0]),',
            '          y + my * A * noise([i * 7.13, time * F, 5.71])];',
            '}'
        ].join("\n");
    }
    function vCall(id, p) {
        return 'v(' + id + ',' + r2(p.x) + ',' + r2(p.y) + ',' + p.mx + ',' + p.my + ')';
    }

    // =================================================================
    // 4. シェイプ生成
    // =================================================================
    function buildSet(comp, src, ctrlName, pts, tris, t0, opts, label, progress) {
        var W = comp.width, H = comp.height, i;
        var layers = [];

        // ---------- 塗り ----------
        if (opts.mode !== 1) {
            var fl = comp.layers.addShape();
            fl.name = uniqueName(comp, "PolyTrace Fill" + label);
            fl.moveBefore(src);
            fl.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([0, 0]);
            fl.property("ADBE Transform Group").property("ADBE Position").setValue([0, 0]);
            layers.push(fl);

            for (i = 0; i < tris.length; i++) {
                var tr = tris[i];
                var a = pts[tr[0]], b = pts[tr[1]], c = pts[tr[2]];
                var cx = (a.x + b.x + c.x) / 3, cy = (a.y + b.y + c.y) / 3;
                // 内接円半径 = 2*面積 / 周長 → サンプル範囲に使う
                var la = Math.sqrt((b.x-c.x)*(b.x-c.x)+(b.y-c.y)*(b.y-c.y));
                var lb = Math.sqrt((a.x-c.x)*(a.x-c.x)+(a.y-c.y)*(a.y-c.y));
                var lc = Math.sqrt((a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y));
                var area = Math.abs((b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y)) / 2;
                var inr = 2 * area / (la + lb + lc);

                var root = fl.property("ADBE Root Vectors Group");
                var grp = root.addProperty("ADBE Vector Group");
                grp.name = "T" + i;
                var pathP = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
                var shapeProp = pathP.property("ADBE Vector Shape");

                if (opts.animate) {
                    shapeProp.expression = [
                        vtxFuncSrc(ctrlName),
                        'var p = [' + vCall(tr[0], a) + ',' + vCall(tr[1], b) + ',' + vCall(tr[2], c) + '];',
                        'var e = C.effect("Seam Fix")(1);',
                        'var cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3;',
                        'for (var k = 0; k < 3; k++) {',
                        '  var dx = p[k][0] - cx, dy = p[k][1] - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;',
                        '  p[k] = [p[k][0] + dx / d * e, p[k][1] + dy / d * e];',
                        '}',
                        'createPath(p, [], [], true);'
                    ].join("\n");
                } else {
                    var sh = new Shape(), vv = [a, b, c], arr = [];
                    for (var q = 0; q < 3; q++) {
                        var dx = vv[q].x - cx, dy = vv[q].y - cy, d = Math.sqrt(dx*dx+dy*dy) || 1;
                        arr.push([vv[q].x + dx / d * 0.6, vv[q].y + dy / d * 0.6]);
                    }
                    sh.vertices = arr; sh.closed = true;
                    shapeProp.setValue(sh);
                }

                var fill = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
                fill.property("ADBE Vector Fill Color").expression = [
                    'var C = thisComp.layer(' + quote(ctrlName) + '), L = thisComp.layer(' + quote(src.name) + ');',
                    'var t = C.effect("Live Color")(1) > 0 ? time : ' + r2(t0) + ';',
                    'var r = Math.max(0.5, ' + r2(inr) + ' * C.effect("Sample Size")(1) / 100);',
                    'var k = L.sampleImage(L.fromComp([' + r2(cx) + ',' + r2(cy) + '], t), [r, r], true, t);',
                    'var tc = C.effect("Tint Color")(1), m = C.effect("Tint Amount")(1) / 100;',
                    'var g = C.effect("Posterize")(1);',
                    'var o = [k[0] + (tc[0] - k[0]) * m, k[1] + (tc[1] - k[1]) * m, k[2] + (tc[2] - k[2]) * m, 1];',
                    'if (g >= 2) { for (var j = 0; j < 3; j++) o[j] = Math.round(o[j] * (g - 1)) / (g - 1); }',
                    'o;'
                ].join("\n");

                if (progress) progress(1);
            }
            fl.property("ADBE Transform Group").property("ADBE Opacity").expression =
                'thisComp.layer(' + quote(ctrlName) + ').effect("Fill Opacity")(1);';
        }

        // ---------- 線（ユニークな辺だけを1本ずつ） ----------
        if (opts.mode !== 0) {
            var wl = comp.layers.addShape();
            wl.name = uniqueName(comp, "PolyTrace Wire" + label);
            wl.moveBefore(layers.length ? layers[0] : src);
            wl.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([0, 0]);
            wl.property("ADBE Transform Group").property("ADBE Position").setValue([0, 0]);
            layers.push(wl);

            var seen = {}, edgeList = [];
            for (i = 0; i < tris.length; i++) {
                var T = tris[i], es = [[T[0], T[1]], [T[1], T[2]], [T[2], T[0]]];
                for (var e = 0; e < 3; e++) {
                    var u = Math.min(es[e][0], es[e][1]), w = Math.max(es[e][0], es[e][1]);
                    if (!seen[u + "_" + w]) { seen[u + "_" + w] = 1; edgeList.push([u, w]); }
                }
            }
            var wroot = wl.property("ADBE Root Vectors Group");
            var wg = wroot.addProperty("ADBE Vector Group");
            wg.name = "Edges";
            for (i = 0; i < edgeList.length; i++) {
                var E = edgeList[i], p0 = pts[E[0]], p1 = pts[E[1]];
                var ep = wl.property("ADBE Root Vectors Group").property("Edges")
                           .property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
                var esp = ep.property("ADBE Vector Shape");
                if (opts.animate) {
                    esp.expression = vtxFuncSrc(ctrlName) + "\n" +
                        'createPath([' + vCall(E[0], p0) + ',' + vCall(E[1], p1) + '], [], [], false);';
                } else {
                    var s2 = new Shape();
                    s2.vertices = [[p0.x, p0.y], [p1.x, p1.y]]; s2.closed = false;
                    esp.setValue(s2);
                }
                if (progress) progress(0.5);
            }
            var st = wl.property("ADBE Root Vectors Group").property("Edges")
                       .property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").expression =
                'thisComp.layer(' + quote(ctrlName) + ').effect("Line Color")(1);';
            st.property("ADBE Vector Stroke Width").expression =
                'thisComp.layer(' + quote(ctrlName) + ').effect("Line Width")(1);';
            st.property("ADBE Vector Stroke Opacity").expression =
                'thisComp.layer(' + quote(ctrlName) + ').effect("Line Opacity")(1);';
            st.property("ADBE Vector Stroke Line Join").setValue(2); // round
            st.property("ADBE Vector Stroke Line Cap").setValue(2);
        }
        return layers;
    }

    // =================================================================
    // メイン
    // =================================================================
    function run(opts) {
        var comp = app.project.activeItem;
        if (!(comp instanceof CompItem)) { alert("コンプを開いてください。"); return; }
        if (comp.selectedLayers.length !== 1) {
            alert("元映像のレイヤーを 1 つだけ選択してから実行してください。"); return;
        }
        var src = comp.selectedLayers[0];
        if (!(src instanceof AVLayer)) { alert("映像/画像/プリコンプのレイヤーを選択してください。"); return; }

        // 同名レイヤーがあるとエクスプレッションの参照先が曖昧になる
        for (var i = 1; i <= comp.numLayers; i++) {
            if (comp.layer(i) !== src && comp.layer(i).name === src.name) {
                alert("「" + src.name + "」と同名のレイヤーが他にあります。\n元映像レイヤーをユニークな名前に変えてから実行してください。");
                return;
            }
        }

        var W = comp.width, H = comp.height;
        var cols = opts.gridCols, rows = Math.max(4, Math.round(cols * H / W));
        var fps = comp.frameRate, fd = comp.frameDuration;

        // 再分割タイミング
        var times = [];
        if (opts.retriEvery > 0) {
            var start = comp.workAreaStart, end = comp.workAreaStart + comp.workAreaDuration;
            var stepT = opts.retriEvery * fd;
            for (var tt = start; tt < end - fd * 0.5; tt += stepT) times.push(tt);
            if (times.length > 40) {
                if (!confirm("再分割が " + times.length + " 回になります（レイヤー数が多く、生成に時間がかかります）。続けますか？")) return;
            }
        } else {
            times.push(comp.time);
        }

        app.beginUndoGroup(SCRIPT_NAME);

        // コントロール用ヌル
        var ctrl = comp.layers.addNull();
        var ctrlName = uniqueName(comp, "PolyTrace Controls");
        ctrl.name = ctrlName;
        ctrl.moveBefore(src);
        addSlider(ctrl, "Fill Opacity", opts.mode === 1 ? 0 : 100);
        addCheckbox(ctrl, "Live Color", true);
        addSlider(ctrl, "Sample Size", 100);
        addSlider(ctrl, "Posterize", 0);
        addColor(ctrl, "Tint Color", [1, 1, 1, 1]);
        addSlider(ctrl, "Tint Amount", 0);
        addColor(ctrl, "Line Color", [1, 1, 1, 1]);
        addSlider(ctrl, "Line Width", 1);
        addSlider(ctrl, "Line Opacity", opts.mode === 0 ? 0 : 100);
        addSlider(ctrl, "Wobble", 0);
        addSlider(ctrl, "Wobble Speed", 1);
        addSlider(ctrl, "Seam Fix", 0.6);

        // 進捗ウィンドウ
        var pw = new Window("palette", SCRIPT_NAME);
        var info = pw.add("statictext", undefined, "解析中...");
        info.preferredSize.width = 320;
        var bar = pw.add("progressbar", undefined, 0, 100);
        bar.preferredSize.width = 320;
        pw.show();

        var estPerSet = opts.points * 2 * (opts.mode === 1 ? 0.75 : (opts.mode === 0 ? 1 : 1.75));
        bar.maxvalue = Math.max(1, estPerSet * times.length);
        var done = 0, tick = 0;
        function progress(w) {
            done += w;
            if (++tick % 20 === 0) { bar.value = Math.min(bar.maxvalue, done); pw.update(); }
        }

        var created = [], fallback = false;
        for (var s = 0; s < times.length; s++) {
            var t0 = times[s];
            info.text = "解析中 (" + (s + 1) + "/" + times.length + ")...";
            pw.update();
            var luma = analyzeLuma(comp, src, cols, rows, t0);
            if (!luma) fallback = true;

            var rng = new RNG(opts.seed * 1000 + s * 7919 + 1);
            var pts = placePoints(W, H, luma, cols, rows, opts.points, opts.edgeBias, rng);
            info.text = "三角形分割中 (" + pts.length + " 点)...";
            pw.update();
            var tris = delaunay(pts, W, H);

            info.text = "シェイプ生成中 (" + tris.length + " 三角形)  " + (s + 1) + "/" + times.length;
            pw.update();
            var label = times.length > 1 ? " #" + (s + 1) : "";
            var ls = buildSet(comp, src, ctrlName, pts, tris, t0, opts, label, progress);

            if (times.length > 1) {
                var tin = t0, tout = (s + 1 < times.length) ? times[s + 1]
                                                           : comp.workAreaStart + comp.workAreaDuration;
                for (var q = 0; q < ls.length; q++) { ls[q].inPoint = tin; ls[q].outPoint = tout; }
            }
            for (var q2 = 0; q2 < ls.length; q2++) created.push(ls[q2]);
        }

        ctrl.moveToBeginning();
        pw.close();
        app.endUndoGroup();

        if (fallback) {
            alert("映像の解析に失敗したため、エッジ寄せなし（均一ランダム）で配置しました。");
        }
    }

    // =================================================================
    // UI
    // =================================================================
    function buildUI(thisObj) {
        var win = (thisObj instanceof Panel) ? thisObj
                : new Window("dialog", SCRIPT_NAME, undefined, {resizeable: false});
        win.orientation = "column";
        win.alignChildren = ["fill", "top"];

        function row(label) {
            var g = win.add("group");
            g.add("statictext", undefined, label).preferredSize.width = 150;
            return g;
        }
        var gP = row("点の数");          var ePts  = gP.add("edittext", undefined, DEF.points);    ePts.characters = 6;
        var gB = row("エッジ寄せ (0-100)"); var eBias = gB.add("edittext", undefined, DEF.edgeBias); eBias.characters = 6;
        var gG = row("解析グリッド横数");  var eGrid = gG.add("edittext", undefined, DEF.gridCols); eGrid.characters = 6;
        var gR = row("再分割 Nフレームごと"); var eRe = gR.add("edittext", undefined, DEF.retriEvery); eRe.characters = 6;
        gR.add("statictext", undefined, "(0=1回)");
        var gS = row("シード");          var eSeed = gS.add("edittext", undefined, DEF.seed);     eSeed.characters = 6;
        var gM = row("モード");
        var dMode = gM.add("dropdownlist", undefined, ["塗りのみ", "線のみ", "塗り + 線"]);
        dMode.selection = DEF.mode;
        var cAnim = win.add("checkbox", undefined, "頂点をエクスプレッション化（揺れ・隙間補正を後から調整）");
        cAnim.value = DEF.animate;

        var gBtn = win.add("group");
        gBtn.alignment = "center";
        var bRun = gBtn.add("button", undefined, "生成", {name: "ok"});
        if (!(win instanceof Panel)) gBtn.add("button", undefined, "キャンセル", {name: "cancel"});

        bRun.onClick = function () {
            var opts = {
                points:     Math.max(10, Math.min(3000, parseInt(ePts.text, 10) || DEF.points)),
                edgeBias:   Math.max(0, Math.min(100, parseFloat(eBias.text) || 0)),
                gridCols:   Math.max(16, Math.min(200, parseInt(eGrid.text, 10) || DEF.gridCols)),
                retriEvery: Math.max(0, parseInt(eRe.text, 10) || 0),
                seed:       parseInt(eSeed.text, 10) || 1,
                mode:       dMode.selection.index,
                animate:    cAnim.value
            };
            if (!(win instanceof Panel)) win.close();
            run(opts);
        };

        if (win instanceof Window) { win.center(); win.show(); }
        else win.layout.layout(true);
    }

    buildUI(thisObj);

})(this);
