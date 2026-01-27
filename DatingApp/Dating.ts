interface NotificationObserver{
    update(message:string):void;
}

class UserNotificationObserver implements NotificationObserver{
    private userId:string;
    constructor(userId:string){
        this.userId=userId;
    }
    update(message:string):void{
        console.log("Notification from user"+this.userId+":"+message);
    }
}

// Observable
class NotificationService{
    private observers:Map<String,NotificationObserver>;
    // Singleton Pattern
    private static instance:NotificationService;
    private constructor(){
        this.observers=new Map<String,NotificationObserver>();
    }
    public static getInstance():NotificationService{
        if(this.instance==null){
            this.instance=new NotificationService();
        }
        return this.instance;
    }
    public registerObserver(userId:string,observer:NotificationObserver){
        this.observers.set(userId,observer);
    }
    public removeObserver(userId:string){
        this.observers.delete(userId);
    }

    public notifyUser(userId:string,message:string){
        if(this.observers.has(userId)){
            this.observers.get(userId)?.update(message);
        }
    }

    public notifyAll(message:string){
        for(const user of this.observers.values()){
            user.update(message);
        }
    }
}

// ------ Basic Models -----

//Gender enum
enum Gender{
    MALE,
    FEMALE,
    NON_BINARY,
    OTHER
}

//Location class
class Locate{
    private latitude:number;
    private longitude:number;

    constructor(lat:number = 0.0, long:number = 0.0){
        this.latitude=lat;
        this.longitude=long;
    }

    public getLatitude():number{
        return this.latitude;
    }

    public getLongitude():number{
        return this.longitude;
    }

    public setLatitude(lat:number):void{
        this.latitude=lat;
    }

    public setLongitude(long:number):void{
        this.longitude=long;
    }
    //calculate distance in KM

    public distanceInKm(other:Locate){
        const earthRadiusKm:number = 6371.0;
        const dLat:number = (other.getLatitude()-this.latitude)*Math.PI/180.0;
        const dLon:number = (other.getLongitude()-this.longitude)*Math.PI/180.0;

        const a:number = Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(this.latitude*Math.PI/180.0)*Math.cos(other.getLatitude()*Math.PI/180.0)*Math.sin(dLon/2)*Math.sin(dLon/2);
        const c:number = 2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
        console.log("This is :",c);
        return earthRadiusKm*c;
    }
}

// Interest class
class Interest{
    private name:string;
    private category:string;

    constructor(name:string,category:string){
        this.name=name||"";
        this.category=category||"";

    }

    public getName():string{
        return this.name;
    }

    public getCategory():string{
        return this.category;

    }

    public setName(name:string):void{
        this.name=name;
    }
    public setCategory(category:string):void{
        this.category=category;
    }
}
//Preference class
class Preference{
    private interestedIn:Gender[];
    private minAge:number;
    private maxAge:number;
    private maxDistance:number;
    private interests:string[];

    constructor(){
        this.interestedIn=[];
        this.minAge=18;
        this.maxAge=90;
        this.maxDistance=100.0;
        this.interests=[];
    }

    public addGenderPreference(gender:Gender):void{
        this.interestedIn.push(gender);
    }

    public removeGenderPreference(gender:Gender):void{
        this.interestedIn = this.interestedIn.filter(g => g !== gender);
    }

    public setAgeRange(minAge:number,maxAge:number):void{
        this.minAge=minAge;
        this.maxAge=maxAge;
    }

    public setMaxDistance(maxDistance:number):void{
        if(maxDistance<0||maxDistance>100){
            console.log("Invalid Max Age");
            return;
        }
        this.maxDistance=maxDistance;
    }

    public addInterest(interest:string):void{
        this.interests.push(interest);
    }

    public removeInterest(interest:string):void{
        this.interests = this.interests.filter(i => i !== interest);
    }

    public isInterestedInGender(gender:Gender):boolean{
        return this.interestedIn.includes(gender);
    }

    public isAgeInRange(age:number):boolean{
        return age >= this.minAge && age <= this.maxAge;
    }

    public isDistanceAcceptable(distance:number):boolean{
        return distance <= this.maxDistance;
    }

    public getInterests():string[]{
        return this.interests;
    }

    public getInterestedGenders():Gender[]{
        return this.interestedIn;
    }

    public getMinAge():number{
        return this.minAge;
    }

    public getMaxAge():number{
        return this.maxAge;
    }

    public getMaxDistance():number{
        return this.maxDistance;
    }
}

//message class
class Message{
    private senderId:string;
    private content:string;
    private timestamp:number;

    constructor(senderId:string,content:string){
        this.senderId=senderId;
        this.content=content;
        this.timestamp=Date.now();
    }

    public getSenderId():string{
        return this.senderId;
    }

    public getContent():string{
        return this.content;
    }

    public getTimestamp():number{
        return this.timestamp;
    }

    public getFormattedTime():string{
        const date = new Date(this.timestamp);
        return date.toLocaleString();
    }
}

//chat room class
class ChatRoom{
    private messages:Message[];
    private participantIds:string[];
    private id:string;

    constructor(roomId:string,userId1:string,userId2:string){
        this.id=roomId;
        this.participantIds=[userId1,userId2];
        this.messages=[];
    }
    public getId():string{
        return this.id;
    }

    public addMessage(senderId:string,content:string){
        const message=new Message(senderId,content);
        this.messages.push(message);
    }
    public hasParticipant(userId:string):boolean{
        return this.participantIds.includes(userId);
    }
    public getMessages():Message[]{
        return this.messages;
    }
    public getParticipantIds():string[]{
        return this.participantIds;
    }
    public displayChat():void{
        console.log("Chat Room ID: "+this.id);
        console.log("Participants: "+this.participantIds.join(", "));
        console.log("Messages:");
        for(const message of this.messages){
            console.log("Sender: "+message.getSenderId());
            console.log("Content: "+message.getContent());
            console.log("Timestamp: "+message.getFormattedTime());
        }
    }

}

//Profile Section

class UserProfile{
    private name:string;
    private age:number;
    private gender:Gender;
    private location:Locate;
    private photos:string[];
    private interests:Interest[];
    private bio:string;
    
    constructor(){
        this.name="";
        this.age=0;
        this.gender=Gender.OTHER;
        this.photos=[];
        this.location=new Locate();
        this.interests=[];
        this.bio="";
    }

    public setName(name:string):void{
        this.name=name;
    }
    public getName():string{
        return this.name;
    }
    public setAge(age:number):void{
        this.age=age;
    }
    public getAge():number{
        return this.age;
    }
    public  setGender(gender:Gender):void{
        if(gender in Gender){
            this.gender=gender;
        }
    }

    public getGender():Gender{
        return this.gender;
    }

    public setLocation(location:Locate):void{
        this.location=location;
    }

    public getLocation():Locate{
        return this.location;
    }

    public setPhotos(photos:string):void{
        this.photos.push(photos);
    }

    public getPhotos():string[]{
        return this.photos;
    }

    public setInterests(name:string,category:string):void{
        const interest = new Interest(name,category);
        this.interests.push(interest);
    }

    public getInterests():Interest[]{
        return this.interests;
    }

    public setBio(bio:string):void{
        this.bio=bio;
    }

    public getBio():string{
        return this.bio;
    }
    public displayProfile():void{
        console.log("Name: "+this.name);
        console.log("Age: "+this.age);
        console.log("Gender: "+Gender[this.getGender()]);
        console.log("Location: "+this.location.getLatitude()+":"+this.location.getLongitude());
        console.log("Photos: "+this.photos.join(", "));
        console.log("Interests: ");
        this.interests.forEach(intereset=>{
            console.log(intereset.getCategory()+":"+intereset.getName());
        })
        console.log("Bio: "+this.bio);
    }

}

// ----- User System ------

enum SwipeAction{
    LEFT,//dislike
    RIGHT //like
}

//User class
class User{
    private id:string;
    private profile:UserProfile;
    private preference:Preference;
    private swipeHistory:Map<string,SwipeAction>;
    private notificationObserver:NotificationObserver;
    
    constructor(id:string){
        this.id=id;
        this.profile=new UserProfile();
        this.preference = new Preference();
        this.swipeHistory=new Map<string,SwipeAction>();
        this.notificationObserver=new UserNotificationObserver(id);
        NotificationService.getInstance().registerObserver(id,this.notificationObserver);
    }
    public getId():string{
        return this.id;

    }
    public getProfile():UserProfile{
        return this.profile;
    }
    public getPreference():Preference{
        return this.preference;
    }
    public swipe(otherUserId:string,action:SwipeAction):void{
        this.swipeHistory.set(otherUserId,action);
    }
    public hasLiked(otherUserId:string):boolean{
       return this.swipeHistory.has(otherUserId)&& this.swipeHistory.get(otherUserId) === SwipeAction.RIGHT;
    }
    public hasDisliked(otherUserId:string):boolean{
        return this.swipeHistory.has(otherUserId)&& this.swipeHistory.get(otherUserId) === SwipeAction.LEFT;
    }
    public hasInteractedWith(otherUserId:string):boolean{
        return this.swipeHistory.has(otherUserId);
    }

    public displayProfile():void{
        this.profile.displayProfile();
    }

}

// -----Location Service -----

interface LocationStrategy{
    findNearbyUsers(location:Locate,maxDistance:number,allUsers:User[]):User[];
}

//Concrete Stategy: Basic Location Strategy

class BasicLocationStrategy implements LocationStrategy{
    findNearbyUsers(location: Locate, maxDistance: number, allUsers: User[]): User[] {
        return allUsers.filter(user=>{
            const distance:number = location.distanceInKm(user.getProfile().getLocation());
            console.log("The distance is",distance);
            return distance<=maxDistance;
        })
    }
}

class LocationService{
    private locationStrategy: LocationStrategy;
    private static instance:LocationService;
    private constructor(){
        this.locationStrategy=new BasicLocationStrategy();
    }
    public static getInstance():LocationService{
        if(!this.instance){
            this.instance = new LocationService();
        }
        return this.instance;
    }

    public setStrategy(strategy:LocationStrategy):void{
        this.locationStrategy=strategy;
    }
    public findNearyByUsers(location:Locate,maxDistance:number,allUsers:User[]):User[]{
        return this.locationStrategy.findNearbyUsers(location,maxDistance,allUsers);
    }
    
}

// ---- Matching System ----

enum MatcherType{
    BASIC,
    INTEREST_BASED,
    LOCATION_BASED
}
interface Matcher{
    calculateCompatibility(user1:User,user2:User):number;
}

class BasicMatcher implements Matcher{
    calculateCompatibility(user1:User,user2:User):number{
        const user1LikeGender=user1.getPreference().isInterestedInGender(user2.getProfile().getGender());
        const user2LikeGender=user2.getPreference().isInterestedInGender(user1.getProfile().getGender());
        // const ageMatch=user1.getProfile().getAge()
        if(!user1LikeGender || !user2LikeGender){
            console.log("Gender not matching");
            return 0;
        }
        const user1AgeRange=user1.getPreference().isAgeInRange(user2.getProfile().getAge());
        const ageMatch=user1AgeRange && user2.getPreference().isAgeInRange(user1.getProfile().getAge());
        if(!ageMatch){
            return 0;
        }
        const distance = user1.getProfile().getLocation().distanceInKm(user2.getProfile().getLocation());
        const user1LocationRange=user1.getPreference().isDistanceAcceptable(distance);
        const user2LocationRange=user2.getPreference().isDistanceAcceptable(distance);
        if(!user1LocationRange || !user2LocationRange){
            return 0;
        }
        return 0.5;
    }
}

class InterestsBasedMatcher implements Matcher{
    calculateCompatibility(user1: User, user2: User): number {
        const basicMatcher =new BasicMatcher();
        const basicScore = basicMatcher.calculateCompatibility(user1,user2);
        if(basicScore == 0){
            return 0;
        }
        const user1Interests = user1.getProfile().getInterests();
        const user2Interests = user2.getProfile().getInterests();
        const user1PreferedInterests = user1.getPreference().getInterests();
        const user2PreferedInterests = user2.getPreference().getInterests();
        const user2PreferedInterestsCount = user1Interests.filter(interest=>user2PreferedInterests.includes(interest.getName())).length;
        const user1PreferedInterestsCount = user2Interests.filter(interest=>user1PreferedInterests.includes(interest.getName())).length;
        const totalInterestsCount = user1Interests.length + user2Interests.length;
        const preferedInterestsCount = user1PreferedInterestsCount + user2PreferedInterestsCount;
        const interesetScore = 0.3*(preferedInterestsCount/totalInterestsCount);
        return basicScore + interesetScore;
    }
}

class LocationBasedMatcher implements Matcher{
    calculateCompatibility(user1: User,user2:User):number{
        const interesetMatcher = new InterestsBasedMatcher();
        const baseScore = interesetMatcher.calculateCompatibility(user1,user2);
        if(baseScore == 0){
            return 0;
        }
        
        const distance = user1.getProfile().getLocation().distanceInKm(user2.getProfile().getLocation());
        const maxDistance = Math.min(user1.getPreference().getMaxDistance(),user2.getPreference().getMaxDistance());
        const distanceRatio = 1 - (distance/maxDistance);
        const locationScore = maxDistance>0?0.2*distanceRatio:0;
        return baseScore + locationScore;
    }
}

class MatcherFactory{
    static createMatcher(matcherType:MatcherType):Matcher{
        switch(matcherType){
            case MatcherType.BASIC:
                return new BasicMatcher();
            case MatcherType.INTEREST_BASED:
                return new InterestsBasedMatcher();
            case MatcherType.LOCATION_BASED:
                return new LocationBasedMatcher();
            default:
                return new BasicMatcher();
        }
    }
}

/// ------ Dating App ------

class DatingApp{
    private users:User[];
    private chatRooms:ChatRoom[];
    private matcher:Matcher;
    
    private static instance:DatingApp;
    private constructor(){
        this.users=[];
        this.chatRooms=[];
        this.matcher=MatcherFactory.createMatcher(MatcherType.LOCATION_BASED);
    }
    public static getInstance():DatingApp{
        if(!this.instance){
            this.instance = new DatingApp();
        }
        return this.instance;
    }

    public setMatcher(matcherType:MatcherType):void{
        this.matcher = MatcherFactory.createMatcher(matcherType);
    }
    public createUser(userId:string):User{
        const user = new User(userId);
        this.users.push(user);
        return user;
    }
    public getUserById(userId:string):User|undefined{
        return this.users.find(user=>user.getId()===userId);
    }

    public findNearyByUsers(userId:string,maxDistance:number):User[]{
        const user = this.getUserById(userId);
        if(!user){
            return [];
        }
        let nearbyUsers:User[] = LocationService.getInstance().findNearyByUsers(user.getProfile().getLocation(),maxDistance,this.users);
         nearbyUsers=nearbyUsers.filter(u => u.getId() !== user.getId());
         console.log("Nearby Users length", nearbyUsers.length);
        let filteredUsers:User[]=[];
        for(const u of nearbyUsers){
            if(!user?.hasInteractedWith(u.getId())){
                const score = this.matcher.calculateCompatibility(user,u);
                console.log("Score is :",score);
                if(score>=0){
                    filteredUsers.push(u);
                }
            }
        }
        return filteredUsers;
    }

    public swipe(userId:string,targetUserId:string,action:SwipeAction):boolean{
        const user = this.getUserById(userId);
        const targetUser = this.getUserById(targetUserId);
        if(!user || !targetUser){
            console.log("User not found");
            return false;
        }
        user.swipe(targetUserId,action);
        //check for match
        if(action == SwipeAction.RIGHT&&targetUser.hasLiked(userId)){
            console.log("It's a match");
            const chatRoomId = userId+"_"+targetUserId;
            const chatRoom = new ChatRoom(chatRoomId,userId,targetUserId);
            this.chatRooms.push(chatRoom);

            //notify both users
            NotificationService.getInstance().notifyUser(userId,"You have a match with :" +targetUser.getProfile().getName());
            NotificationService.getInstance().notifyUser(targetUserId,"You have a match with :" +user.getProfile().getName());
            return true;
        }
        return false;
        
    }

    public getChatRoom(user1Id:string,user2Id:string):ChatRoom | null{
        for(const chatRoom of this.chatRooms){
            if(chatRoom.hasParticipant(user1Id)&&chatRoom.hasParticipant(user2Id)){
                return chatRoom;
            }
        }
        return null;
    }

    public sendMessage(senderId:string,receiverId:string,content:string):void{
        const chatRoom = this.getChatRoom(senderId,receiverId);
        if(!chatRoom){
            console.log("Chat room not found");
            return;
        }
        
        chatRoom.addMessage(senderId,content);
        NotificationService.getInstance().notifyUser(receiverId,"You have a new message from " + this.getUserById(senderId)?.getProfile().getName());
    }

    public displayUser(userId:string):void{
        const user = this.getUserById(userId);
        if(!user){
            console.log("User not found");
            return;
        }
        user.displayProfile();
    }

    public displayChatRoom(user1Id:string,user2Id:string):void{
        const chatRoom = this.getChatRoom(user1Id,user2Id);
        if(!chatRoom){
            console.log("Chat room not found");
            return;
        }
        chatRoom.displayChat();
    }
}

// ---- Main ----

class BumbleClone{
    public static main():void{
        const app = DatingApp.getInstance();
        const user1 = app.createUser("user1");
        const user2 = app.createUser("user2");

        const profile1=user1.getProfile();
        const profile2=user2.getProfile();
        profile1.setName("Rohan");
        profile1.setAge(28);
        profile1.setGender(Gender.MALE);
        profile1.setBio("I am a software developer");
        profile1.setPhotos("rohan_photo1.jpg");
        profile1.setInterests("Coding", "Programming");
        profile1.setInterests("Travel", "Lifestyle");
        profile1.setInterests("Music", "Entertainment");

        profile2.setName("Rahul");
        profile2.setAge(25);
        profile2.setGender(Gender.MALE);
        profile2.setBio("I am a software developer");
        profile2.setPhotos("rahul_photo1.jpg");
        profile2.setInterests("Painting", "Art");
        profile2.setInterests("Travel", "Lifestyle");
        profile2.setInterests("Music", "Entertainment");

        const preference1=user1.getPreference();
        const preference2=user2.getPreference();
        preference1.setAgeRange(20,30);
        preference1.setMaxDistance(100);
        preference1.addInterest("Coding");
        preference1.addInterest("Travel");
        preference1.addInterest("Music");
        preference1.addGenderPreference(Gender.MALE);
        

        preference2.setAgeRange(18,29);
        preference2.setMaxDistance(100);
        preference2.addInterest("Coding");
        preference2.addInterest("Travel");
        preference2.addInterest("Music");
        preference2.addGenderPreference(Gender.MALE);

        const location1=new Locate();
        location1.setLatitude(12.9716);
        location1.setLongitude(77.5946);
        profile1.setLocation(location1);

        const location2=new Locate();
        location2.setLatitude(12.8916);
        location2.setLongitude(77.5946);
        profile2.setLocation(location2);

        console.log("User 1:");
        app.displayUser("user1");
        console.log("User 2:");
        app.displayUser("user2");

        //find nearby users for user1
        const nearbyUsers = app.findNearyByUsers("user1",10);
        console.log("Nearby users for user1:");
        for(const user of nearbyUsers){
            console.log(user.getProfile().getName());
        }

        //swipe right on user2
        app.swipe("user1","user2",SwipeAction.RIGHT);

        //user2 swipe right on user1
        app.swipe("user2","user1",SwipeAction.RIGHT);

        //display chat room
        app.displayChatRoom("user1","user2");

        //send message
        app.sendMessage("user1","user2","Hello");

        app.sendMessage("user2","user1","Hi");

        //display chat room
        app.displayChatRoom("user1","user2");
        
    }
}

BumbleClone.main();