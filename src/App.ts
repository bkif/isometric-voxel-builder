import * as THREE from "three";
import { VoxelGrid } from "./editor/voxelGrid";

export function mountApp(root: HTMLElement): void {
  root.innerHTML = `
    <div style="position:relative;width:100vw;height:100vh;">
      <canvas id="vox-canvas" style="display:block;width:100%;height:100%;"></canvas>
      <div style="position:absolute;top:16px;left:16px;background:rgba(2,6,23,0.8);padding:12px 16px;border-radius:10px;font-size:12px;">
        <div style="font-weight:700;color:#38bdf8;">Isometric Voxel Builder</div>
        <div style="margin-top:6px;display:flex;gap:8px;align-items:center;">
          <input id="color" type="color" value="#38bdf8">
          <button id="export-btn" type="button">Export JSON</button>
        </div>
      </div>
    </div>
  `;

  const canvas = root.querySelector<HTMLCanvasElement>("#vox-canvas")!;
  const colorInput = root.querySelector<HTMLInputElement>("#color")!;
  const grid = new VoxelGrid();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020617);
  scene.add(new THREE.GridHelper(20, 20, 0x334155, 0x1e293b));
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));

  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(10, 10, 10);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);

  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const addVoxel = (x: number, y: number, z: number, color: string) => {
    grid.add(x, y, z, color);
    const mesh = new THREE.Mesh(boxGeo, new THREE.MeshStandardMaterial({ color }));
    mesh.position.set(x, y + 0.5, z);
    scene.add(mesh);
  };
  addVoxel(0, 0, 0, "#38bdf8");

  root.querySelector<HTMLButtonElement>("#export-btn")!.addEventListener("click", () => {
    const blob = new Blob([grid.toJSON()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "voxels.json";
    a.click();
  });

  canvas.addEventListener("click", () => {
    const rx = Math.floor(Math.random() * 6 - 3);
    const rz = Math.floor(Math.random() * 6 - 3);
    addVoxel(rx, 0, rz, colorInput.value);
  });

  const loop = () => {
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
