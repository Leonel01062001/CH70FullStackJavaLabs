export class Player {
  constructor(name, level) {
    this.name = String(name);
    this.level = parseInt(level);
    this.exp = 0;

    this.levelUp = function(){
      this.level = this.level + 1;
    }
    this.info = function(){
      return(`${this.name} has reached Level ${this.level}!`);
    }
    this.gaiExperience = function(XP){
      this.exp += Number(XP);
      while (this.exp >= 100) {
        this.levelUp();
        this.exp -= 100
      }
    }
  }
}
