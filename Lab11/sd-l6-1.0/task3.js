// Task 3: addUser(first_name, last_name, email)

export async function addUser(first_name, last_name, email){
    const response = await fetch("http://localhost:3000/users"); //Se gaurda la respuesta de la API
    const usuarios = await response.json(); // Se transforam a un JSON la respuesta

    let maxId = 0; //Variable auxiliar para encontrar el mayor id

    for (let i = 0; i < usuarios.length; i++) { // Se itera comparando los id's de usuario
        if (Number(usuarios[i].id) > maxId) { //Si se encuentra un id mayor:
            maxId = Number(usuarios[i].id);  // Se guarda como el nuevo ID mayor
        }
        
    }

    const newUser = { // info del nuevo usuario a crear
        id: maxId + 1,
        first_name: first_name,
        last_name: last_name,
        email: email
    };
    
    const postUser = await fetch("http://localhost:3000/users",{ //Se hace un POST
        method: "POST",
        headers: {
            "content-Type": "application/json"
        },
        body: JSON.stringify(newUser) // Añadimos la info del nuevo usuario
    });

    const createdUser = await postUser.json();
    console.log(createdUser); // Devolvemos la info del usuario creado

}