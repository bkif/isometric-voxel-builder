export interface VoxelData {
  x: number;
  y: number;
  z: number;
  color: string;
}

export class VoxelGrid {
  private voxels = new Map<string, VoxelData>();

  private key(x: number, y: number, z: number): string {
    return `${x},${y},${z}`;
  }

  add(x: number, y: number, z: number, color: string): void {
    this.voxels.set(this.key(x, y, z), { x, y, z, color });
  }

  remove(x: number, y: number, z: number): void {
    this.voxels.delete(this.key(x, y, z));
  }

  toJSON(): string {
    return JSON.stringify(Array.from(this.voxels.values()), null, 2);
  }
}
