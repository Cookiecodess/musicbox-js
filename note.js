class Note {
    constructor(radius, speed, cylinder) {
        this.radius = radius;
        this.cylinder = cylinder;
        this.speed = speed;
        this.offset = 0;
        this.position = this.cylinder.getPosition(this.offset);
    }

    move() {
        this.offset += this.speed;
        this.position = this.cylinder.getPosition(this.offset);
        // console.log(this.offset);
        // const angle = this.offset % (Math.PI*2);
        // console.log(angle);
    }

    draw(ctx) {
        const angle = this.offset % (Math.PI*2);
        if (angle < Math.PI/2 || angle > Math.PI*3/2) {
            ctx.beginPath();
            ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI*2);
            ctx.closePath();
            ctx.strokeStyle = "white";
            ctx.fillStyle = "white";
            ctx.stroke();
            ctx.fill();
        }        
    }
}