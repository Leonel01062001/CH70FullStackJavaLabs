// Task 2: listUsers()
export async function listUsers(){
    const respuesta = await fetch("http://localhost:3000/users"); //se guarda la respuesta de la API
    const datos = await respuesta.json();//Se transforma la respuesta a un JSON
    console.log("["); //Se usa la misma estructura que pide el test
    
    for (let i = 0; i < datos.length; i++) { //Se iteran todos los usuarios y se imprimen sus datos con el formato JSON
        console.log("{");
        console.log(`  id: ${datos[i].id},`);
        console.log(`  first_name: '${datos[i].first_name}',`);
        console.log(`  last_name: '${datos[i].last_name}',`);
        console.log(`  email: '${datos[i].email}'`);

        if (i < datos.length - 1) {//Si no es el último usuario de pone coma
            console.log("},");
        } else {
            console.log("}"); // Si es el último usuario no se pone coma
        }
    }

    console.log("]"); //Se cierra la lista
}
