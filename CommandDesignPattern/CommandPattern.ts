// interface for the commands
interface Command{
    execute():void;
    undo():void;
}

// receiver class
class Light{
    public on():void{
        console.log("Light is ON");

    }
    public off():void{
        console.log("Light is OFF");
    }
}   

class Fan{
    public on():void{
        console.log("Fan is ON");
    }
    public off():void{
        console.log("Fan is OFF");
    }
}

class LightCommand implements Command{
    private light:Light;
    constructor(l:Light){
        this.light=l;
    }
    public execute():void{
        this.light.on();     
    }
    public undo():void{
        this.light.off();
    }

}

class FanCommand implements Command{
    private fan:Fan;
    constructor(f:Fan){
        this.fan=f;
    }
    public execute():void{
        this.fan.on();
    }
    public undo():void{
        this.fan.off();
    }
}

class RemoteController{
    private static numButtons:number=4;
    private buttons:(Command | null)[];
    private buttonPressed:boolean[];
    constructor(){
        this.buttons = new Array(RemoteController.numButtons);
        this.buttonPressed = new Array(RemoteController.numButtons);
        for(let i=0;i<RemoteController.numButtons;i++){
            this.buttons[i]=null;
            this.buttonPressed[i]=false;
        }
    }
    public setCommand(idx:number,command:Command){
        if(idx>=0&&idx<RemoteController.numButtons){
            this.buttons[idx]=command;
            this.buttonPressed[idx]=false;
        }
    }

    public pressButtons(idx:number){
        if(idx>=0 && idx<RemoteController.numButtons){
             const command = this.buttons[idx];
             if (command != null) {
                if(!this.buttonPressed[idx]){
                    command.execute();
                }
                else{
                    command.undo();
                }
                this.buttonPressed[idx]=!this.buttonPressed[idx];
             } else {
                console.log("No Command Assigned to the Button");
             }
        }
        else{
            console.log("Invalid Button Index");
        }
    }
    
}

class CommandPattern{
    public static main():void{
        const livingRoomLight=new Light();
        const ceilingFan=new Fan();
        const remote = new RemoteController();
        remote.setCommand(0,new LightCommand(livingRoomLight));
        remote.setCommand(2,new FanCommand(ceilingFan));
        remote.pressButtons(0);
        remote.pressButtons(1);
        remote.pressButtons(2);
        remote.pressButtons(2);
        remote.pressButtons(1);
        remote.pressButtons(0);
    }
}
CommandPattern.main();