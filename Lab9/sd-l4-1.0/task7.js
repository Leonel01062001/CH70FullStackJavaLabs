export class Player {
  constructor(name, level) {
    this.name = String(name);
    this.level = parseInt(level);
    this.exp = 0;
    this.inventory = {};

    this.levelUp = function(){
      this.level = this.level + 1;
    }
    this.info = function(){
      return(`${this.name} has reached Level ${this.level}!`);
    }
    this.gainExperience = function(XP){
      this.exp += Number(XP);
      while (this.exp >= 100) {
        this.levelUp();
        this.exp -= 100
      }
    }

    this.addItem = function(item) {
      if(this.inventory[item]){
        this.inventory[item] += 1;
      }else{
        this.inventory[item] = 1;
      }
    }
    this.removeItem = function(item) {
      if(this.inventory[item]){
        if (this.inventory[item] < 1) {
          console.log("Ya no tienes items para usar");
        }else{
          this.inventory[item] -= 1;
        }
      }else{
        console.log("Nunca tuviste ese item");
      }
    }

  }
}

export class Party{
  constructor(){
    this.members = [];

    this.addMembers = function(player){
      this.members.push(player);
    }
  }

  removeMember(player){
    const position = this.members.indexOf(player);
    if (position!== -1) {
      this.members.splice(position,1);
    }
  }
}

let player1 = new Player("Leonel", 6);
console.log(player1);

player1.addItem("Espada");
player1.addItem("Pocion");
player1.addItem("Pocion");
player1.addItem("Escudo");
player1.addItem("Arco");
console.log(player1.inventory);

player1.removeItem("Pocion");
player1.removeItem("Escudo");
player1.removeItem("Escudo");

console.log(player1.inventory);

/*let player2 = new Player("Alejandro", 6);
let player3 = new Player("Danyaell", 5);
let player4 = new Player("Daniel", 4);
let player5 = new Player("Juybry", 6);
let party = new Party();

party.addMembers(player1);
party.addMembers(player2);
party.addMembers(player3);
party.addMembers(player4);
party.addMembers(player5);

console.log(party);

party.removeMember(player5)
console.log(party);*/