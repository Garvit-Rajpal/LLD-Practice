// This is to desing a leave approval system using Chain of Responsibility pattern
abstract class LeaveHandler {
    protected nextHandler:LeaveHandler|null;
    constructor(){
        this.nextHandler=null;
    }
    setNext(next:LeaveHandler){
        this.nextHandler=next;
    }
    abstract handleLeaveRequest(days:number):void;
}

class TeamLead extends LeaveHandler{
    handleLeaveRequest(days:number):void{
        if(days<2){
            console.log("Team Lead Approved Leave");

        }
        else{
            if(this.nextHandler!=null){
                this.nextHandler.handleLeaveRequest(days);
            }
            else{
                console.log("Leave Request Rejected");
            }
        }
    }
}

class Manager extends LeaveHandler{
    handleLeaveRequest(days:number):void{
        if(days<5){
            console.log("Manager Approved Leave");
        }
        else{
            if(this.nextHandler!=null){
                this.nextHandler.handleLeaveRequest(days);
            }
            else{
                console.log("Leave Request Rejected");
            }
        }
    }
}

class Director extends LeaveHandler{
    handleLeaveRequest(days:number):void{
        if(days<10){
            console.log("Director Approved Leave");
        }
        else{
            if(this.nextHandler!=null){
                this.nextHandler.handleLeaveRequest(days);
            }
            else{
                console.log("Leave Request Rejected");
            }
        }
    }
}

class Employee{
    public submitLeaveRequest(days:number):void{
        const teamLead=new TeamLead();
        const manager=new Manager();
        const director=new Director();
        teamLead.setNext(manager);
        manager.setNext(director);
        teamLead.handleLeaveRequest(days);
    }
}

const employee = new Employee();
employee.submitLeaveRequest(2);
employee.submitLeaveRequest(5);
employee.submitLeaveRequest(10);
employee.submitLeaveRequest(15);
