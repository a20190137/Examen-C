document.writeln("1) Repite 15 veces el nombre de tu colegio, uno debajo del otro<br>");
let colegio = "Juan XXIII";
for (let i = 0; i < 15; i++) {
    document.writeln(colegio + "<br>");
}
document.writeln("2) Repite el color de tu promoción 10 veces separado con espacios<br>");
let color = "Rojo";
let resultado2 = "";
for (let i = 0; i < 10; i++) {
    resultado2 += color + " ";
}
document.writeln(resultado2.trim() + "<br>");

document.writeln("3) Muestra los 20 primeros números impares separados por una coma<br>");
let resultado3 = "";
for (let i = 1; i <= 39; i += 2) {
    resultado3 += i + (i < 39 ? "," : "");
}
document.writeln(resultado3 + "<br>");
document.writeln("4) Muestra los múltiplos de 11 hasta el 121, separados por guiones:<br>");
let resultado4 = "";
for (let i = 11; i <= 121; i += 11) {
    resultado4 += i + (i < 121 ? "-" : "");
}
document.writeln(resultado4 + "<br>");

document.writeln("5) Muestra la tabla de multiplicar del 9.<br>");
let resultado5 = "";
for (let i = 1; i <= 12; i++) {
    resultado5 += `9 x ${i} = ${9 * i}<br>`;
}
document.writeln(resultado5);



































