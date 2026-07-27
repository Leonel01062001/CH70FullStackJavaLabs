export class Player {
  constructor(nombre, nivel) {
    this.name = String(nombre);
    this.level = parseInt(nivel);

    this.levelUp = function(nombre, nivel){
      this.level++
      console.log(`${nombre} has reached Level ${nivel}!`);
    }
    this.info = function(){
      console.log(`${this.name} has reached Level ${this.level}!`);
    }
  }

}

/*let player1 = new Player("Grog", 3)
player1.subirNivel('Grog', 4);
*/
