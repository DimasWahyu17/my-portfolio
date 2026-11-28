/** Pesawat terbang 3D (Three.js, dimuat saat dibutuhkan). Mengembalikan null jika WebGL tidak tersedia. */
export async function createPlane3D(canvas) {
  try {
    const T = await import('three');
    const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, premultipliedAlpha: false });
    renderer.setClearColor(0x000000, 0);
    const scene = new T.Scene();
    const camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 1000);
    camera.position.z = 400;

    const matBody = new T.MeshStandardMaterial({ color: '#f2f4ff', roughness: 0.4, metalness: 0.1 });
    const matWing = new T.MeshStandardMaterial({ color: '#cfd5f7', roughness: 0.5, metalness: 0.1 });
    const matGold = new T.MeshStandardMaterial({ color: '#ffd166', roughness: 0.35, metalness: 0.25 });
    const matGlass = new T.MeshStandardMaterial({ color: '#0b1230', roughness: 0.15, metalness: 0.5 });

    const mesh = new T.Group();

    // Badan pesawat memanjang di sumbu X (hidung di +X)
    const fuselage = new T.Mesh(new T.CylinderGeometry(4.8, 4.2, 42, 16), matBody);
    fuselage.rotation.z = -Math.PI / 2;
    fuselage.position.x = -2;
    mesh.add(fuselage);

    // Hidung pesawat (nose cone)
    const nose = new T.Mesh(new T.ConeGeometry(4.8, 14, 16), matBody);
    nose.rotation.z = -Math.PI / 2;
    nose.position.x = 26;
    mesh.add(nose);

    // Ekor meruncing
    const tailCone = new T.Mesh(new T.ConeGeometry(4.2, 12, 16), matBody);
    tailCone.rotation.z = Math.PI / 2;
    tailCone.position.x = -29;
    mesh.add(tailCone);

    // Kaca kokpit
    const cockpit = new T.Mesh(new T.BoxGeometry(6, 5.2, 3.6), matGlass);
    cockpit.position.set(20.5, 0, 2.2);
    cockpit.rotation.y = 0.28;
    mesh.add(cockpit);

    // Sayap utama kiri & kanan (membentang di sumbu Y)
    const wingShape = new T.Shape();
    wingShape.moveTo(8, 0);
    wingShape.lineTo(-10, 28);
    wingShape.lineTo(-18, 28);
    wingShape.lineTo(-8, 0);
    wingShape.closePath();
    const wingGeo = new T.ExtrudeGeometry(wingShape, { depth: 1.4, bevelEnabled: false });

    const rightWing = new T.Mesh(wingGeo, matWing);
    rightWing.position.set(2, 2, -0.7);
    mesh.add(rightWing);

    const leftWing = new T.Mesh(wingGeo, matWing);
    leftWing.scale.y = -1;
    leftWing.position.set(2, -2, -0.7);
    mesh.add(leftWing);

    // Wingtip aksen emas
    const tipGeo = new T.BoxGeometry(7, 2.2, 2.6);
    const tipR = new T.Mesh(tipGeo, matGold);
    tipR.position.set(-12, 29, 0.4);
    const tipL = new T.Mesh(tipGeo, matGold);
    tipL.position.set(-12, -29, 0.4);
    mesh.add(tipR, tipL);

    // Mesin jet kembar di bawah sayap
    const engGeo = new T.CylinderGeometry(2.2, 1.9, 9, 12);
    engGeo.rotateZ(-Math.PI / 2);
    const engR = new T.Mesh(engGeo, matGold);
    engR.position.set(1, 13, -2.5);
    const engL = new T.Mesh(engGeo, matGold);
    engL.position.set(1, -13, -2.5);
    mesh.add(engR, engL);

    // Stabilizer ekor horizontal kiri & kanan
    const hTailShape = new T.Shape();
    hTailShape.moveTo(4, 0);
    hTailShape.lineTo(-5, 11);
    hTailShape.lineTo(-10, 11);
    hTailShape.lineTo(-4, 0);
    hTailShape.closePath();
    const hTailGeo = new T.ExtrudeGeometry(hTailShape, { depth: 1, bevelEnabled: false });

    const hTailR = new T.Mesh(hTailGeo, matWing);
    hTailR.position.set(-24, 1.5, 0);
    const hTailL = new T.Mesh(hTailGeo, matWing);
    hTailL.scale.y = -1;
    hTailL.position.set(-24, -1.5, 0);
    mesh.add(hTailR, hTailL);

    // Sirip ekor vertikal (+Z mengarah ke atas/kamera)
    const vTailShape = new T.Shape();
    vTailShape.moveTo(6, 0);
    vTailShape.lineTo(-6, 11);
    vTailShape.lineTo(-11, 11);
    vTailShape.lineTo(-6, 0);
    vTailShape.closePath();
    const vTailGeo = new T.ExtrudeGeometry(vTailShape, { depth: 1.2, bevelEnabled: false });
    vTailGeo.rotateX(Math.PI / 2);
    const vTail = new T.Mesh(vTailGeo, matGold);
    vTail.position.set(-24, 0.6, 2);
    mesh.add(vTail);

    const group = new T.Group();
    group.add(mesh);
    scene.add(group, new T.AmbientLight(0xffffff, 0.8 * Math.PI));
    const sun = new T.DirectionalLight(0xffffff, 0.95 * Math.PI);
    sun.position.set(-200, 300, 400);
    scene.add(sun);

    return {
      resize(w, h, dpr) {
        renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
        Object.assign(camera, { left: -w / 2, right: w / 2, top: h / 2, bottom: -h / 2 });
        camera.updateProjectionMatrix();
      },
      render(P, cam, Z, t) {
        const k = 1.1 * Math.max(Z, 0.8);
        group.scale.set(k, k, k);
        group.position.set((P.x - cam.x) * Z, -(P.y - cam.y) * Z, 0);
        group.rotation.z = -P.a;
        mesh.rotation.x = P.bank * 0.7;
        mesh.rotation.y = -0.18 + Math.sin(t / 400) * 0.05;
        renderer.render(scene, camera);
      },
      dispose() { renderer.dispose(); },
    };
  } catch { return null; }
}
