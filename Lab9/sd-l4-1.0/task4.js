export class Player {
  constructor(name, level) {
    this.name = String(name);
    this.level = parseInt(level);

    this.levelUp = function(){
      this.level = this.level + 1;
    }
    this.info = function(){
      return(`${this.name} has reached Level ${this.level}!`);
    }
  }

}

/*const player4 = new Player("Grog", 4);
console.log(player4.info());
player4.levelUp();
console.log(player4.info());*/