var temperatura = Number(prompt("digite sua temperatura"))

if (temperatura <= 15) {
    alert("frio")
}
else if (temperatura >= 16 && temperatura <= 25) {
    alert("Agradavel")
}
else if (temperatura >= 26 && temperatura <= 35) {
    alert("Quente")
}
else if (temperatura > 35) {
    alert("Muito quente")
}
else {
    alert("temperatura invalida")
}