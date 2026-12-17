class Dude{
    constructor(x,y,z){
        this.x=x;
        this.y=y
        this.z=z;
        this.dx=0.01;

        this.obj=dudeTemplate.cloneNode(true);
        this.obj.addEventListener("click", ()=>{
            this.walk=true;
        })

        this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z});
        scene.append(this.obj);

    }
    walk(){
        if(this.walk=true){
            this.x+=this.dx;
            this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z});
        }
    }
}