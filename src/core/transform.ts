import { Vector3 } from '../types';

export class Transform {
    private position: Vector3 = { x: 0, y: 0, z: 0 };
    private rotation: Vector3 = { x: 0, y: 0, z: 0 };
    private scale: Vector3 = { x: 1, y: 1, z: 1 };

    public setPosition(x: number, y: number, z: number = 0): void {
        this.position = { x, y, z };
    }

    public getPosition(): Vector3 {
        return { ...this.position };
    }

    public translate(x: number, y: number, z: number = 0): void {
        this.position.x += x;
        this.position.y += y;
        this.position.z += z;
    }

    public setRotation(x: number, y: number, z: number): void {
        this.rotation = { x, y, z };
    }

    public getRotation(): Vector3 {
        return { ...this.rotation };
    }

    public rotate(x: number, y: number, z: number): void {
        this.rotation.x += x;
        this.rotation.y += y;
        this.rotation.z += z;
    }

    public setScale(x: number, y: number, z: number = 1): void {
        this.scale = { x, y, z };
    }

    public getScale(): Vector3 {
        return { ...this.scale };
    }

    public scale(x: number, y: number, z: number = 1): void {
        this.scale.x *= x;
        this.scale.y *= y;
        this.scale.z *= z;
    }

    public lookAt(target: Vector3): void {
        const dx = target.x - this.position.x;
        const dy = target.y - this.position.y;
        const dz = target.z - this.position.z;
        this.rotation.y = Math.atan2(dx, dz);
        this.rotation.x = Math.atan2(dy, Math.sqrt(dx * dx + dz * dz));
    }
}