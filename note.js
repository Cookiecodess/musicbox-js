class Note {
    constructor(radius, cylinder, startPos=0) {
        this.radius = radius;
        this.cylinder = cylinder;
        this.startPos = startPos;
        this.offset = 0;
        this.position = this.cylinder.getPosition(offset);
    }

    

    draw(ctx) {
        ctx.beginPath();
        // for (let a = 0; a < Math.PI*2; a += 0.01) {
        //     x = this.position.x + Math.cos(a) * this.radius;
        //     y = this.position.y - Math.sin(a) * this.radius;
        //     ctx.lineTo(x, y);
        // }
        ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI*2);
        ctx.closePath();
        ctx.strokeStyle = "white";
        ctx.fillStyle = "white";
        ctx.stroke();
        ctx.fill();
    }
}