

// Type your code below this line!
function FriendList(names) {
    this.names = names;

    this.frienN = function (number) {
        return this.names[number];
    }
}

const amigos = new FriendList([process.argv[2],process.argv[3],process.argv[4]]);

console.log(amigos.names);

// Type your code above this line!

