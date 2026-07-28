// Task 4: delUser(number)

export async function delUser(number) {
    await fetch(`${globalThis.getServerURL()}/users/${number}`, { // concatenamos al final de la URL el id a eliminar
        method: "DELETE" // método DELETE
    });
}