class Car{
    constructor(x,y,z){
        this.x=x;
        this.y=y
        this.z=z;
        this.dz=0.01;

        this.obj=carTemplate.cloneNode(true);
        this.obj.addEventListener("click", ()=>{
            this.drive=true;
        })

        this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z});
        scene.append(this.obj);

    }
    drive(){
        if(this.drive){
            this.z+=this.dz;
            this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z});
        }
    }
}