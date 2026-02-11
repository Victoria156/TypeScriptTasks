interface Programmer {
    javaScript: boolean;
    typeScript: boolean;
}

interface Musician {
    sing: boolean;
    play: boolean;
}

class MyProgrammer implements Programmer, Musician {
    javaScript = true;
    typeScript = true;
    sing = false;
    play = false;
}

type Skill = "ui"|"api"|"performance";

class QAProgrammer extends MyProgrammer {
    constructor( public primarySkill?: Skill){
        super();
        }
    testCode(){
        console.log("Testing");
    }
    describe(): string {
            switch(this.primarySkill){
                case "ui":
                    return "UI Testing";
                    break;
                case "api":
                    return "API Testing";
                    break;
                case "performance":
                    return "Performance Testing";
                    break;
                default:
                    return "General Testing";
            }
    }
}

const programmer1 = new MyProgrammer();
console.log("JavaScript support:", programmer1.javaScript);
console.log("Sing?", programmer1.sing);

const tester1 = new QAProgrammer("performance");
console.log(tester1.primarySkill);

const tester2 = new QAProgrammer("ui");
console.log(tester2.describe());

const tester3 = new QAProgrammer();
console.log(tester3.describe());

tester2.testCode();