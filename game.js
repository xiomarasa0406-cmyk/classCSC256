function displayInfo(event) {
    // so there is where the form i made form html page is being called and the event is being passed to the function.
    event.preventDefault();
    // Get the values from the form
    let txtName = document.getElementById("txtName").value;
    let txtWeapon = document.getElementById("txtWeapon").value;
    let numHealth = document.getElementById("numHealth").value;
    let numPoints = document.getElementById("numPoints").value;

    // Build the output
    let output = "User Name: " + txtName + "\n\n" +
                 "Weapon: " + txtWeapon + "\n\n" +
                 "Health/Damage: " + numHealth + "\n\n" +
                 "Point Total: " + numPoints;

    // Display the output
    document.getElementById("txtaOutput").value = output;
} 

