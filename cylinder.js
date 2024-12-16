class Cylinder {
    constructor(center, radius) {
        this.center = center;
        this.radius = radius;
    }

    getPosition(offset) {
        return {
            x: this.center,
            y: this.center + Math.sin(offset) * this.radius
        };            
    }

    draw(ctx) {
        ctx.beginPath();
        for (let a = 0; a < Math.PI*2; a += 0.01) {
            const pos = this.getPosition(a);
            ctx.lineTo(pos.x, pos.y);
        }
        ctx.closePath();
        ctx.strokeStyle = "white";
        ctx.stroke();
    }
}