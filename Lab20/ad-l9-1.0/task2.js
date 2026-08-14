const form = document.getElementById("form1");

form.onsubmit = (event) => {
    event.preventDefault();
    getFormValue();
};


const getFormValue = () =>{
    const formData = new FormData(form);

    const firstName = formData.get("fname");
    const lastName = formData.get("lname");

    console.log("First Name: "+ firstName );
    console.log("last Name: "+ lastName );
};

