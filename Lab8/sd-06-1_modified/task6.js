

// Type your code below this line!
function ShopList(prodList) {
    this.prodList = prodList;
    this.conteo = {};

    for (let i = 0; i < prodList.length; i++) {
        let producto = this.prodList[i];
        if (this.conteo[producto]) {
            this.conteo[producto] += 1;
        } else {
            this.conteo[producto] = 1;
        }
        
    }
}

const products = process.argv.slice(2);


let pedido = new ShopList(products)

console.log(pedido.conteo);

// Type your code above this line!

