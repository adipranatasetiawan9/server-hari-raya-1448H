(function(){
  "use strict";
  var cOrbBack = document.querySelector(".ik-orbit-belakang");
  var cOrbFront = document.querySelector(".ik-orbit-depan");
  var cCyber = document.querySelector(".ik-cyber-kanvas");
  var cLokasi = document.querySelector(".ik-lokasi-kanvas");
  var cBrain = document.querySelector(".ik-brain-kanvas");
  var cKetupat = Array.prototype.slice.call(document.querySelectorAll(".ketupat-kanvas"));
  if (!cOrbBack && !cCyber && !cLokasi && !cBrain && !cKetupat.length) return;

  function roundBox(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function rot3D(x, y, z, ax, ay, az) {
    var cy = Math.cos(ay), sy = Math.sin(ay);
    var x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    var cx = Math.cos(ax), sx = Math.sin(ax);
    var y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
    var cz = Math.cos(az), sz = Math.sin(az);
    return { x: x1 * cz - y2 * sz, y: x1 * sz + y2 * cz, z: z2 };
  }

  function proj(p, cx, cy, f) {
    var s = f / (f + p.z);
    return { x: cx + p.x * s, y: cy + p.y * s, z: p.z, s: s };
  }

  /* ===== 1. 3D BUMI GLOBAL + ORBIT DEPAN/BELAKANG + SANGKAR HOLOGRAM ===== */
  function gambarOrbitBumi3D(ctxB, ctxF, w, h, t) {
    ctxB.clearRect(0, 0, w, h);
    ctxF.clearRect(0, 0, w, h);
    var cx = w * 0.5, cy = h * 0.45;

    // Alas Proyeksi 3D Hologram
    ctxB.strokeStyle = "rgba(63, 240, 255, 0.75)";
    ctxB.lineWidth = 2.4;
    ctxB.beginPath(); ctxB.ellipse(cx, h * 0.91, w * 0.37, h * 0.068, 0, 0, Math.PI * 2); ctxB.stroke();
    ctxB.strokeStyle = "rgba(255, 201, 77, 0.7)";
    ctxB.beginPath(); ctxB.ellipse(cx, h * 0.91, w * 0.22, h * 0.042, 0, 0, Math.PI * 2); ctxB.stroke();

    // Sangkar 3D Latitude/Longitude di depan bola bumi
    ctxF.save();
    ctxF.translate(cx, cy);
    ctxF.rotate(-0.22);
    ctxF.strokeStyle = "rgba(120, 248, 255, 0.35)";
    ctxF.lineWidth = 1.3;
    var rG = w * 0.375;
    ctxF.beginPath(); ctxF.arc(0, 0, rG, 0, Math.PI * 2); ctxF.stroke();
    var merPhase = (t * 0.7) % Math.PI;
    ctxF.beginPath(); ctxF.ellipse(0, 0, Math.abs(Math.cos(merPhase)) * rG, rG, 0, 0, Math.PI * 2); ctxF.stroke();
    ctxF.beginPath(); ctxF.ellipse(0, 0, rG, rG * 0.28, 0, 0, Math.PI * 2); ctxF.stroke();
    ctxF.restore();

    // Cincin Orbit 3D Miring (Setengah Belakang di ctxB, Setengah Depan di ctxF)
    var tilt = -0.38, rx = w * 0.46, ry = h * 0.16;
    [ctxB, ctxF].forEach(function(c, idx) {
      c.save();
      c.translate(cx, cy);
      c.rotate(tilt);
      c.strokeStyle = idx === 0 ? "rgba(63, 240, 255, 0.45)" : "rgba(255, 212, 92, 0.98)";
      c.lineWidth = idx === 0 ? 2.6 : 3.4;
      c.beginPath();
      if (idx === 0) c.ellipse(0, 0, rx, ry, 0, Math.PI, Math.PI * 2);
      else c.ellipse(0, 0, rx, ry, 0, 0, Math.PI);
      c.stroke();
      c.restore();
    });

    // 2 Satelit 3D mengorbit
    [0, Math.PI].forEach(function(off, idx) {
      var ang = t * 1.75 + off;
      var sx = Math.cos(ang) * rx, sy = Math.sin(ang) * ry;
      var depan = Math.sin(ang) >= 0;
      var target = depan ? ctxF : ctxB;
      target.save();
      target.translate(cx, cy);
      target.rotate(tilt);
      target.fillStyle = idx === 0 ? "#ffc94d" : "#3ff0ff";
      target.shadowColor = idx === 0 ? "#ffc94d" : "#3ff0ff";
      target.shadowBlur = depan ? 14 : 4;
      target.beginPath(); target.arc(sx, sy, depan ? 5.6 : 3.5, 0, Math.PI * 2); target.fill();
      target.restore();
    });
  }

  /* ===== 2. IKON 3D CYBER SECURITY MODEL TERBARU (PERISAI 3D EKSTRUSI + KUBUS 3D + GEMBOK 3D) ===== */
  function gambarCyber3D(ctx, w, h, t) {
    ctx.clearRect(0, 0, w, h);
    var cx = w * 0.5, cy = h * 0.44;
    var yaw = Math.sin(t * 1.45) * 0.34;
    var pitch = Math.cos(t * 1.1) * 0.12;

    // Alas Proyeksi 3D
    ctx.strokeStyle = "rgba(57, 255, 136, 0.7)";
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(cx, h * 0.91, w * 0.36, h * 0.066, 0, 0, Math.PI * 2); ctx.stroke();

    // Sangkar Kubus Enkripsi 3D Berputar
    var cs = 62;
    var cubePts = [
      [-cs,-cs,-cs],[cs,-cs,-cs],[cs,cs,-cs],[-cs,cs,-cs],
      [-cs,-cs,cs],[cs,-cs,cs],[cs,cs,cs],[-cs,cs,cs]
    ].map(function(v) { return proj(rot3D(v[0], v[1], v[2], 0.38, t * 0.9, 0.15), cx, cy, 320); });
    var edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    ctx.strokeStyle = "rgba(63, 240, 255, 0.32)";
    ctx.lineWidth = 1.4;
    edges.forEach(function(e) {
      ctx.beginPath(); ctx.moveTo(cubePts[e[0]].x, cubePts[e[0]].y); ctx.lineTo(cubePts[e[1]].x, cubePts[e[1]].y); ctx.stroke();
    });

    // Kontur Perisai 3D (12 titik kurva) dengan Ekstrusi Tebal 3D (z = -14 sampai +14)
    var pts2D = [
      [0, -68], [32, -56], [58, -42], [56, 2], [44, 38], [22, 60],
      [0, 74], [-22, 60], [-44, 38], [-56, 2], [-58, -42], [-32, -56]
    ];

    function polyPerisai(zOff) {
      return pts2D.map(function(p) { return proj(rot3D(p[0], p[1], zOff, pitch, yaw, 0), cx, cy, 300); });
    }

    var pBack = polyPerisai(16);
    var pFront = polyPerisai(-10);

    // Dinding Samping 3D Bevel Perisai
    for (var i = 0; i < pts2D.length; i++) {
      var j = (i + 1) % pts2D.length;
      ctx.beginPath();
      ctx.moveTo(pBack[i].x, pBack[i].y);
      ctx.lineTo(pBack[j].x, pBack[j].y);
      ctx.lineTo(pFront[j].x, pFront[j].y);
      ctx.lineTo(pFront[i].x, pFront[i].y);
      ctx.closePath();
      ctx.fillStyle = i < 6 ? "#08307a" : "#228be6";
      ctx.fill();
    }

    // Muka Depan Perisai 3D Berfaset Kiri-Kanan
    ctx.beginPath();
    pFront.forEach(function(pt, idx) { if (idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); });
    ctx.closePath();
    var gRim = ctx.createLinearGradient(cx - 60, cy - 70, cx + 60, cy + 70);
    gRim.addColorStop(0, "#ffffff");
    gRim.addColorStop(0.35, "#5ceeff");
    gRim.addColorStop(0.7, "#ffc94d");
    gRim.addColorStop(1, "#0d47a1");
    ctx.fillStyle = gRim;
    ctx.fill();

    // Inti Dalam Perisai 3D
    var pInner = pts2D.map(function(p) { return proj(rot3D(p[0] * 0.83, p[1] * 0.83, -12, pitch, yaw, 0), cx, cy, 300); });
    ctx.beginPath();
    pInner.forEach(function(pt, idx) { if (idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); });
    ctx.closePath();
    ctx.save();
    ctx.clip();
    var gCore = ctx.createLinearGradient(cx - 50, cy - 55, cx + 50, cy + 55);
    gCore.addColorStop(0, "#38bdf8");
    gCore.addColorStop(0.5, "#0369a1");
    gCore.addColorStop(1, "#041847");
    ctx.fillStyle = gCore;
    ctx.fillRect(0, 0, w, h);

    // Laser Scanner 3D Emerald
    var scanY = cy + Math.sin(t * 2.8) * 44;
    var gScan = ctx.createLinearGradient(0, scanY - 10, 0, scanY + 10);
    gScan.addColorStop(0, "rgba(57,255,136,0)");
    gScan.addColorStop(0.5, "rgba(57,255,136,0.98)");
    gScan.addColorStop(1, "rgba(57,255,136,0)");
    ctx.fillStyle = gScan;
    ctx.fillRect(0, scanY - 10, w, 20);
    ctx.restore();

    // Gembok 3D Metalik Timbul di Depan Perisai (z = -24)
    var cLock = proj(rot3D(0, 4, -24, pitch, yaw, 0), cx, cy, 300);
    ctx.save();
    ctx.translate(cLock.x, cLock.y);
    ctx.scale(cLock.s, cLock.s);
    ctx.strokeStyle = "#f0fbff";
    ctx.lineWidth = 6.2;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(0, -10, 14, Math.PI, 0); ctx.lineTo(14, 0); ctx.moveTo(-14, -10); ctx.lineTo(-14, 0); ctx.stroke();

    // Badan Gembok 3D dengan Sisi Tebal
    ctx.fillStyle = "#08296b";
    roundBox(ctx, -17, -1, 38, 27, 6);
    ctx.fill();
    var gBody = ctx.createLinearGradient(-20, -2, 20, 26);
    gBody.addColorStop(0, "#ffffff");
    gBody.addColorStop(0.5, "#bae6fd");
    gBody.addColorStop(1, "#38bdf8");
    ctx.fillStyle = gBody;
    roundBox(ctx, -20, -2, 38, 27, 6);
    ctx.fill();

    ctx.fillStyle = "#031542";
    ctx.beginPath(); ctx.arc(-1, 9, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-2.8, 10, 3.6, 8);
    ctx.restore();

    // 3 Node Firewall 3D Mengorbit
    for (var k = 0; k < 3; k++) {
      var a = t * 2.1 + k * (Math.PI * 2 / 3);
      var np = proj(rot3D(Math.cos(a) * 76, Math.sin(a) * 18, Math.sin(a) * 65, 0.25, 0, 0), cx, cy, 300);
      ctx.fillStyle = k === 0 ? "#ffc94d" : "#39ff88";
      ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(np.x, np.y, 4.2 * np.s, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  /* ===== 3. IKON 3D LOKASI MODEL TERBARU (PIN MERAH 3D KLASIK + PETA KOTA ISOMETRIK 3D) ===== */
  function gambarLokasi3D(ctx, w, h, t) {
    ctx.clearRect(0, 0, w, h);
    var cx = w * 0.5, baseY = h * 0.77;

    // Peta Hologram Isometrik 3D dengan Ketebalan Sisi
    ctx.fillStyle = "#08347a";
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.44, baseY);
    ctx.lineTo(cx, baseY + 21);
    ctx.lineTo(cx + w * 0.44, baseY);
    ctx.lineTo(cx + w * 0.44, baseY + 8);
    ctx.lineTo(cx, baseY + 29);
    ctx.lineTo(cx - w * 0.44, baseY + 8);
    ctx.closePath();
    ctx.fill();

    var gMap = ctx.createLinearGradient(cx - w * 0.42, baseY - 21, cx + w * 0.42, baseY + 21);
    gMap.addColorStop(0, "rgba(63, 240, 255, 0.65)");
    gMap.addColorStop(1, "rgba(14, 116, 214, 0.35)");
    ctx.fillStyle = gMap;
    ctx.strokeStyle = "#5ceeff";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, baseY - 21);
    ctx.lineTo(cx + w * 0.44, baseY);
    ctx.lineTo(cx, baseY + 21);
    ctx.lineTo(cx - w * 0.44, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Garis Grid Jalan 3D di atas peta
    ctx.strokeStyle = "rgba(220, 252, 255, 0.65)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.22, baseY - 10.5); ctx.lineTo(cx + w * 0.22, baseY + 10.5);
    ctx.moveTo(cx + w * 0.22, baseY - 10.5); ctx.lineTo(cx - w * 0.22, baseY + 10.5);
    ctx.stroke();

    // 4 Blok Landmark 3D Kecil di Sudut Peta
    [[-46, -2], [46, -2], [-22, 9], [24, -10]].forEach(function(b) {
      var bx = cx + b[0], by = baseY + b[1];
      ctx.fillStyle = "rgba(63, 240, 255, 0.85)";
      ctx.fillRect(bx - 5, by - 9, 10, 9);
      ctx.fillStyle = "#ffc94d";
      ctx.fillRect(bx - 5, by - 11, 10, 3);
    });

    // Gelombang Radar 3D Ganda
    var p1 = (t * 0.6) % 1, p2 = (t * 0.6 + 0.5) % 1;
    [p1, p2].forEach(function(p) {
      ctx.strokeStyle = "rgba(63, 240, 255," + (1 - p) * 0.95 + ")";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(cx, baseY, 10 + p * w * 0.33, 4 + p * 14, 0, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Bayangan 3D Pin di atas Peta
    var bob = Math.sin(t * 3.1) * 5.5;
    var sk = 1 - (bob + 5.5) * 0.025;
    ctx.fillStyle = "rgba(0, 0, 0, 0.62)";
    ctx.beginPath(); ctx.ellipse(cx, baseY, 17 * sk, 6 * sk, 0, 0, Math.PI * 2); ctx.fill();

    // Busur Sinyal Satelit Emas 3D
    ctx.strokeStyle = "#ffc94d";
    ctx.lineWidth = 2.6;
    ctx.setLineDash([7, 4]);
    ctx.beginPath();
    ctx.moveTo(w * 0.08, baseY - 10);
    ctx.quadraticCurveTo(w * 0.16, h * 0.22, cx - 22, h * 0.33 + bob);
    ctx.stroke();
    ctx.setLineDash([]);

    // Pin Lokasi Merah 3D Mengilap (Khas Versi Lama + Kedalaman Ekstrusi 3D)
    var py = h * 0.33 + bob, pr = w * 0.285;
    var tiltX = Math.sin(t * 2.0) * 0.16;
    ctx.save();
    ctx.translate(cx, py);
    ctx.scale(1 - Math.abs(tiltX) * 0.22, 1);

    // Sisi Ketebalan 3D Gelap Pin
    ctx.fillStyle = "#4a0210";
    ctx.beginPath();
    ctx.arc(4, 2, pr, Math.PI * 0.82, Math.PI * 0.18, false);
    ctx.quadraticCurveTo(pr * 0.72 + 4, pr * 0.95 + 2, 4, pr * 1.72 + 2);
    ctx.quadraticCurveTo(-pr * 0.72 + 4, pr * 0.95 + 2, Math.cos(Math.PI * 0.82) * pr + 4, Math.sin(Math.PI * 0.82) * pr + 2);
    ctx.closePath();
    ctx.fill();

    // Badan Utama Pin Merah 3D
    var gPin = ctx.createRadialGradient(-pr * 0.38, -pr * 0.42, 3, 0, 4, pr * 1.7);
    gPin.addColorStop(0, "#ffe4e6");
    gPin.addColorStop(0.28, "#fb3753");
    gPin.addColorStop(0.78, "#9f0923");
    gPin.addColorStop(1, "#590212");
    ctx.fillStyle = gPin;
    ctx.beginPath();
    ctx.arc(0, 0, pr, Math.PI * 0.82, Math.PI * 0.18, false);
    ctx.quadraticCurveTo(pr * 0.72, pr * 0.95, 0, pr * 1.72);
    ctx.quadraticCurveTo(-pr * 0.72, pr * 0.95, Math.cos(Math.PI * 0.82) * pr, Math.sin(Math.PI * 0.82) * pr);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 228, 230, 0.7)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Kilau Kaca 3D
    ctx.fillStyle = "rgba(255, 255, 255, 0.56)";
    ctx.beginPath();
    ctx.ellipse(-pr * 0.44, -pr * 0.36, pr * 0.23, pr * 0.4, -0.48, 0, Math.PI * 2);
    ctx.fill();

    // Cincin Dalam & Inti Bola Putih 3D
    ctx.fillStyle = "rgba(69, 3, 15, 0.75)";
    ctx.beginPath(); ctx.arc(0, 2, pr * 0.47, 0, Math.PI * 2); ctx.fill();
    var gCore = ctx.createRadialGradient(-5, -5, 1, 0, 0, pr * 0.43);
    gCore.addColorStop(0, "#ffffff");
    gCore.addColorStop(0.65, "#e2e8f0");
    gCore.addColorStop(1, "#94a3b8");
    ctx.fillStyle = gCore;
    ctx.beginPath(); ctx.arc(0, 0, pr * 0.42, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  /* ===== 4. IKON 3D BRAIN MANUSIA ANATOMIS (GYRI & SULCI BERLAPIS 3D + SINAPSIS) ===== */
  function gambarBrain3D(ctx, w, h, t) {
    ctx.clearRect(0, 0, w, h);
    var cx = w * 0.5, cy = h * 0.43;

    // Alas Proyeksi 3D
    ctx.strokeStyle = "rgba(63, 240, 255, 0.68)";
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(cx, h * 0.91, w * 0.36, h * 0.065, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255, 201, 77, 0.65)";
    ctx.beginPath(); ctx.ellipse(cx, h * 0.91, w * 0.21, h * 0.04, 0, 0, Math.PI * 2); ctx.stroke();

    // Aura Neural
    var aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, w * 0.46);
    aura.addColorStop(0, "rgba(56, 189, 248, 0.35)");
    aura.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2); ctx.fill();

    // Brainstem (Batang Otak 3D)
    var gStem = ctx.createLinearGradient(cx - 12, cy + 34, cx + 12, cy + 74);
    gStem.addColorStop(0, "#60a5fa");
    gStem.addColorStop(0.5, "#1d4ed8");
    gStem.addColorStop(1, "#091b54");
    ctx.fillStyle = gStem;
    ctx.strokeStyle = "#93c5fd";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy + 36);
    ctx.quadraticCurveTo(cx - 8, cy + 56, cx - 4, cy + 72);
    ctx.lineTo(cx + 6, cy + 72);
    ctx.quadraticCurveTo(cx + 10, cy + 56, cx + 12, cy + 36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cerebellum (Otak Kecil 3D Berlipat Halus)
    [-1, 1].forEach(function(dir) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      var gCer = ctx.createLinearGradient(6, 26, 48, 52);
      gCer.addColorStop(0, "#7dd3fc");
      gCer.addColorStop(0.6, "#1e40af");
      gCer.addColorStop(1, "#07174a");
      ctx.fillStyle = gCer;
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(6, 28);
      ctx.bezierCurveTo(24, 24, 50, 26, 47, 40);
      ctx.bezierCurveTo(44, 52, 20, 54, 6, 44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "rgba(224, 242, 254, 0.78)";
      ctx.lineWidth = 1.5;
      for (var r = 32; r <= 43; r += 4.5) {
        ctx.beginPath(); ctx.moveTo(9, r); ctx.lineTo(43, r); ctx.stroke();
      }
      ctx.restore();
    });

    // Cerebrum 3D (Hemisfer Kiri & Kanan dengan Tabung Lipatan Gyri 3D Timbul)
    [-1, 1].forEach(function(dir) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);

      // Dasar Volume Hemisfer 3D
      var gBase = ctx.createRadialGradient(26, -24, 6, 28, -2, 74);
      gBase.addColorStop(0, "#e0f2fe");
      gBase.addColorStop(0.35, "#38bdf8");
      gBase.addColorStop(0.75, "#1e3a8a");
      gBase.addColorStop(1, "#05113d");
      ctx.fillStyle = gBase;
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 2.4;

      ctx.beginPath();
      ctx.moveTo(2, -54);
      ctx.bezierCurveTo(20, -62, 44, -52, 52, -36);
      ctx.bezierCurveTo(66, -30, 72, -14, 66, -2);
      ctx.bezierCurveTo(74, 12, 66, 30, 48, 34);
      ctx.bezierCurveTo(38, 42, 18, 42, 6, 34);
      ctx.lineTo(2, 30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Punggungan Gyri 3D Timbul (3-layer tubular shading: shadow -> body -> specular highlight)
      var gyri = [
        [10, -45, 28, -40, 18, -26, 38, -22],
        [8, -22, 30, -28, 34, -8, 58, -16],
        [7, 0, 28, -8, 36, 12, 61, 4],
        [10, 20, 30, 12, 40, 28, 55, 19],
        [32, -46, 44, -30, 34, -18, 54, -24],
        [18, 4, 26, 18, 16, 28, 32, 32]
      ];

      gyri.forEach(function(s) {
        // Celah Sulcus Dalam
        ctx.strokeStyle = "rgba(2, 10, 38, 0.95)";
        ctx.lineWidth = 6.2;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(s[0], s[1] + 2); ctx.bezierCurveTo(s[2], s[3] + 2, s[4], s[5] + 2, s[6], s[7] + 2); ctx.stroke();

        // Punggungan Gyrus 3D
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3.6;
        ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.bezierCurveTo(s[2], s[3], s[4], s[5], s[6], s[7]); ctx.stroke();

        // Kilau Specular Atas Gyrus
        ctx.strokeStyle = "rgba(240, 249, 255, 0.9)";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(s[0] - 1, s[1] - 1.5); ctx.bezierCurveTo(s[2] - 1, s[3] - 1.5, s[4] - 1, s[5] - 1.5, s[6] - 1, s[7] - 1.5); ctx.stroke();
      });

      // Impuls Sinapsis Emas Mengalir
      var pulse = (Math.sin(t * 3.3 + (dir > 0 ? 1.5 : 0)) + 1) * 0.5;
      ctx.strokeStyle = "rgba(255, 201, 77," + (0.45 + pulse * 0.55) + ")";
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(8, -22); ctx.bezierCurveTo(30, -28, 34, -8, 58, -16); ctx.stroke();

      var nx = 8 + pulse * 50, ny = -20 + Math.sin(pulse * Math.PI * 2) * 6;
      ctx.fillStyle = "#ffc94d";
      ctx.shadowColor = "#ffc94d"; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(nx, ny, 4, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();
    });

    // Belahan Longitudinal Tengah Otak
    ctx.strokeStyle = "#020924";
    ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.moveTo(cx, cy - 54); ctx.lineTo(cx, cy + 32); ctx.stroke();
  }

  /* ===== 5. 4 IKON 3D BELAH KETUPAT ANYAMAN POLIGON 3D BERVOLUME ===== */
  function gambarKetupat3D(ctx, w, h, t, fase) {
    ctx.clearRect(0, 0, w, h);
    var cx = w * 0.5, cy = h * 0.45;
    var ayun = Math.sin(t * 2.2 + fase) * 0.09;
    var yaw = Math.sin(t * 1.9 + fase) * 0.36;

    ctx.save();
    ctx.translate(cx, 6);
    ctx.rotate(ayun);
    ctx.translate(-cx, -6);

    var rx = w * 0.39, ry = h * 0.275;

    // 1. Tali Gantung & Simpul Mahkota Janur 3D di Atas
    ctx.strokeStyle = "#ffe680";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx, 2); ctx.lineTo(cx, cy - ry - 4); ctx.stroke();

    var gKnot = ctx.createRadialGradient(cx - 6, cy - ry - 10, 2, cx, cy - ry - 5, 24);
    gKnot.addColorStop(0, "#fffbeb");
    gKnot.addColorStop(0.5, "#84cc16");
    gKnot.addColorStop(1, "#1a4d12");
    ctx.fillStyle = gKnot;
    ctx.beginPath(); ctx.ellipse(cx, cy - ry - 5, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2; ctx.stroke();

    // 2. Dua Pita Ekor Janur 3D Melengkung di Bawah
    var gTail1 = ctx.createLinearGradient(cx - 38, cy + ry - 4, cx - 10, h - 8);
    gTail1.addColorStop(0, "#fde047");
    gTail1.addColorStop(0.55, "#ca8a04");
    gTail1.addColorStop(1, "#713f12");
    ctx.fillStyle = gTail1;
    ctx.beginPath();
    ctx.moveTo(cx - 5, cy + ry - 4);
    ctx.quadraticCurveTo(cx - 34, cy + ry + 32, cx - 44, h - 10);
    ctx.lineTo(cx - 25, h - 5);
    ctx.quadraticCurveTo(cx - 15, cy + ry + 32, cx, cy + ry);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.6; ctx.stroke();

    var gTail2 = ctx.createLinearGradient(cx + 8, cy + ry - 4, cx + 40, h - 8);
    gTail2.addColorStop(0, "#a3e635");
    gTail2.addColorStop(0.55, "#16a34a");
    gTail2.addColorStop(1, "#14532d");
    ctx.fillStyle = gTail2;
    ctx.beginPath();
    ctx.moveTo(cx + 5, cy + ry - 4);
    ctx.quadraticCurveTo(cx + 34, cy + ry + 32, cx + 44, h - 10);
    ctx.lineTo(cx + 25, h - 5);
    ctx.quadraticCurveTo(cx + 15, cy + ry + 32, cx, cy + ry);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.6; ctx.stroke();

    // Proyeksi Titik 3D Bantal Ketupat (u, v dari -1 sampai +1, kedalaman dome Z)
    function ptKetupat(u, v, zExtra) {
      var dome = Math.max(0, 1 - 0.45 * (u * u + v * v));
      var x3 = (u - v) * 0.5 * rx;
      var y3 = (u + v) * 0.5 * ry;
      var z3 = -dome * 28 + (zExtra || 0);
      return proj(rot3D(x3, y3, z3, 0.12, yaw, 0), cx, cy, 320);
    }

    // 3. Ekstrusi Tebal 3D Belakang (Ketebalan Ketupat)
    for (var d = 14; d >= 2; d -= 3) {
      var b0 = ptKetupat(-1, -1, d), b1 = ptKetupat(1, -1, d), b2 = ptKetupat(1, 1, d), b3 = ptKetupat(-1, 1, d);
      ctx.beginPath();
      ctx.moveTo(b0.x, b0.y); ctx.lineTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y); ctx.lineTo(b3.x, b3.y);
      ctx.closePath();
      ctx.fillStyle = d > 8 ? "#071f09" : "#154718";
      ctx.fill();
    }

    // 4. Dasar Bayangan Celah Anyaman
    var f0 = ptKetupat(-1, -1, 0), f1 = ptKetupat(1, -1, 0), f2 = ptKetupat(1, 1, 0), f3 = ptKetupat(-1, 1, 0);
    ctx.beginPath();
    ctx.moveTo(f0.x, f0.y); ctx.lineTo(f1.x, f1.y); ctx.lineTo(f2.x, f2.y); ctx.lineTo(f3.x, f3.y);
    ctx.closePath();
    ctx.fillStyle = "#08240a";
    ctx.fill();

    // 5. Grid Anyaman Janur 4x4 Poligon 3D Bervolume (Setiap kotak anyaman timbul & berbayang)
    var N = 4;
    var step = 2 / N;
    var pad = 0.045;
    for (var iu = 0; iu < N; iu++) {
      for (var iv = 0; iv < N; iv++) {
        var u0 = -1 + iu * step + pad;
        var u1 = -1 + (iu + 1) * step - pad;
        var v0 = -1 + iv * step + pad;
        var v1 = -1 + (iv + 1) * step - pad;

        var isGold = (iu + iv) % 2 === 0;
        var zLift = isGold ? -3.2 : -1.2;

        var q0 = ptKetupat(u0, v0, zLift);
        var q1 = ptKetupat(u1, v0, zLift);
        var q2 = ptKetupat(u1, v1, zLift);
        var q3 = ptKetupat(u0, v1, zLift);

        ctx.beginPath();
        ctx.moveTo(q0.x, q0.y);
        ctx.lineTo(q1.x, q1.y);
        ctx.lineTo(q2.x, q2.y);
        ctx.lineTo(q3.x, q3.y);
        ctx.closePath();

        var gTile = ctx.createLinearGradient(q0.x, q0.y, q2.x, q2.y);
        if (isGold) {
          gTile.addColorStop(0, "#fef9c3");
          gTile.addColorStop(0.45, "#facc15");
          gTile.addColorStop(1, "#a16207");
        } else {
          gTile.addColorStop(0, "#bef264");
          gTile.addColorStop(0.45, "#22c55e");
          gTile.addColorStop(1, "#14532d");
        }
        ctx.fillStyle = gTile;
        ctx.fill();

        // Garis serat janur 3D di tengah tiap ruas
        ctx.strokeStyle = isGold ? "rgba(255,255,255,0.65)" : "rgba(220,252,231,0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        if (isGold) {
          ctx.moveTo((q0.x + q3.x) * 0.5, (q0.y + q3.y) * 0.5);
          ctx.lineTo((q1.x + q2.x) * 0.5, (q1.y + q2.y) * 0.5);
        } else {
          ctx.moveTo((q0.x + q1.x) * 0.5, (q0.y + q1.y) * 0.5);
          ctx.lineTo((q3.x + q2.x) * 0.5, (q3.y + q2.y) * 0.5);
        }
        ctx.stroke();
      }
    }

    // 6. Bingkai Emas 3D Luar Ketupat
    ctx.beginPath();
    ctx.moveTo(f0.x, f0.y); ctx.lineTo(f1.x, f1.y); ctx.lineTo(f2.x, f2.y); ctx.lineTo(f3.x, f3.y);
    ctx.closePath();
    ctx.strokeStyle = "#fef08a";
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.restore();
  }

  var obCtx = cOrbBack ? cOrbBack.getContext("2d") : null;
  var ofCtx = cOrbFront ? cOrbFront.getContext("2d") : null;
  var yCtx = cCyber ? cCyber.getContext("2d") : null;
  var lCtx = cLokasi ? cLokasi.getContext("2d") : null;
  var bCtx = cBrain ? cBrain.getContext("2d") : null;
  var kList = cKetupat.map(function(el) {
    return { ctx: el.getContext("2d"), w: el.width, h: el.height, fase: parseFloat(el.getAttribute("data-fase") || "0") };
  });

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var last = 0;

  function renderAll(ts) {
    var t = ts * 0.001;
    if (obCtx && ofCtx) gambarOrbitBumi3D(obCtx, ofCtx, cOrbBack.width, cOrbBack.height, t);
    if (yCtx) gambarCyber3D(yCtx, cCyber.width, cCyber.height, t);
    if (lCtx) gambarLokasi3D(lCtx, cLokasi.width, cLokasi.height, t);
    if (bCtx) gambarBrain3D(bCtx, cBrain.width, cBrain.height, t);
    for (var i = 0; i < kList.length; i++) {
      gambarKetupat3D(kList[i].ctx, kList[i].w, kList[i].h, t, kList[i].fase);
    }
  }

  var tampak = true;
  try {
    var h1 = document.getElementById("h1");
    if (h1 && "IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { tampak = e[0].isIntersecting; window.__h1Tampak = tampak; }, { threshold: 0.05 }).observe(h1);
    }
  } catch (e) {}

  function loop(ts) {
    // animasi dijeda saat tab tersembunyi, halaman 1 tidak terlihat, atau offline; lalu jalan lagi otomatis
    var diam = reduce || document.hidden || !tampak || document.body.classList.contains("offline");
    if (!diam && ts - last >= 66) {   // sekitar 15 bingkai per detik (lebih ringan untuk HP)
      last = ts;
      renderAll(ts);
    }
    requestAnimationFrame(loop);
  }

  renderAll(0);
  if (!reduce) requestAnimationFrame(loop);
})();
