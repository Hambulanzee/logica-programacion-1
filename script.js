// El usuario debe de ingresar los 3 numeros 
let num1 = parseFloat(prompt("Ingresa el primer número:"));
let num2 = parseFloat(prompt("Ingresa el segundo número:"));
let num3 = parseFloat(prompt("Ingresa el tercer número:"));

//identificar si los números son iguales
    if (num1 === num2 && num2 === num3) {
        console.log(`Los tres números son iguales: ${num1}, ${num2}, ${num3}`);     //debe de arrojar el mensaje una vez comprobado
    } else {
        let numeros = [num1, num2, num3];

//ordenar los numeros, menor a mayor then mayor a menor
        let ascendente = [...numeros].sort((a, b) => a - b);
        let descendente = [...numeros].sort((a, b) => b - a);

        let numeroMenor = ascendente[0];
        let numeroCentro = ascendente[1];
        let numeroMayor = ascendente[2];

//La consola debe de mostar el ordenamiento de los numeros
        console.log("Ordenados de mayor a menor: " + descendente.join(", ")); //> a <
        console.log("Ordenados de menor a mayor: " + ascendente.join(", ")); // < a >

        
}