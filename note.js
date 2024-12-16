class Note {
    constructor(cylinder, radius, speed, frequency, offset) {
        this.cylinder = cylinder;
        this.radius = radius;
        this.speed = speed;
        this.frequency = frequency;
        this.offset = offset;
        this.round = 0;
        this.position = this.cylinder.getPosition(this.offset);
    }

    move() {
        this.offset += this.speed;
        this.position = this.cylinder.getPosition(this.offset);
        const round = Math.floor(this.offset / (Math.PI*2));
        if (this.round != round) {
            console.log("*play*");
            playSound(this.frequency);
            this.round = round;
        }
        
        // console.log(this.offset);
        // console.log(angle);
    }

    draw(ctx) {
        const angle = this.offset % (Math.PI*2);
        // only draw note when it's on "front side" of cylinder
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