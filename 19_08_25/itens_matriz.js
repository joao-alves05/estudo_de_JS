function obterPrimeiraNota(notas) {
  return notas[0];
}

console.log(obterPrimeiraNota([13, 10, 18, 19, 20]))
console.log(obterPrimeiraNota([3, 0, 10, 17]))

// ------------------------------------------------------

function obterNomeCompleto(nomes) {
  return `${nomes[0]} ${nomes[1]}`
}

console.log(obterNomeCompleto(["Samira", "Diniz"]))
console.log(obterNomeCompleto(["Alexandre", "Bessa"]))

// ------------------------------------------------------

function localizacaoDaLoja(coordenadas) {
  return `A loja está localizada em ${coordenadas[0]}, ${coordenadas[1]}`
  }

console.log(localizacaoDaLoja([5.123, 2.374]))
console.log(localizacaoDaLoja([-2.207, 9.319]))

// ------------------------------------------------------

function localizacaoDaLoja(loja, coordenadas) {
  return `${loja} localiza-se na ${coordenadas[0]}, ${coordenadas[1]}`
}

console.log(localizacaoDaLoja("O supermercado", [5.123, 2.374]))
console.log(localizacaoDaLoja("A academia", [-2.207, 9.319]))

// ------------------------------------------------------

function calcularDiferenca(primeiroRetangulo, segundoRetangulo) {
    let pR = primeiroRetangulo[0] * primeiroRetangulo[1]
    let sR = segundoRetangulo[0] * segundoRetangulo[1]
    return pR - sR;
}

console.log(calcularDiferenca([10, 20], [5, 10]))

// ------------------------------------------------------

function corrigirPrimeiroNumero(numeros) {
  if (numeros[0] === 1) {
    numeros[0] += 1
    return numeros
  }
  
}

console.log(corrigirPrimeiroNumero([1, 4, 6, 8]))
console.log(corrigirPrimeiroNumero([1, 10, 13, 19]))

// ------------------------------------------------------

function corrigirSegundoNumero(numeros) {
  if (numeros[1] != 5) {
    numeros[1] = 5
    return numeros
  }
}

console.log(corrigirSegundoNumero([1, 4, 6, 8]))
console.log(corrigirSegundoNumero([1, 10, 13, 19]))

// ------------------------------------------------------

function incrementarPrimeiraTemperatura(temperaturas) {
  temperaturas[0] += 1
  return temperaturas
}

console.log(incrementarPrimeiraTemperatura([3, 5, 4, 7]))
console.log(incrementarPrimeiraTemperatura([-5, 12, 15, 18, 13]))

// ------------------------------------------------------

function quantosItens(itens) {
  return itens.length
}

console.log(quantosItens([-5, 12, 15]))
console.log(quantosItens([13, 10]))
console.log(quantosItens([]))

// ------------------------------------------------------

function obterMensagem(itens) {
  return `Você tem ${itens.length} itens`
}

console.log(obterMensagem([-5, 12, 15])) // "Você tem 3 itens"
console.log(obterMensagem([13, 10])) // "Você tem 2 itens"
console.log(obterMensagem([])) // "Você tem 0 itens"

// ------------------------------------------------------

function obterMensagemDaUltimaTemperatura(temperaturas) {
  return `A última temperatura está na posição ${temperaturas.length - 1}`
}

console.log(obterMensagemDaUltimaTemperatura([-5, 12, 15])) // "A última temperatura está na posição 2"
console.log(obterMensagemDaUltimaTemperatura([13, 10])) // "A última temperatura está na posição 1"

// ------------------------------------------------------

function obterUltimaNota(notas) {
  return notas.length - 1
}

console.log(obterUltimaNota([12, 15, 18])) // 18
console.log(obterUltimaNota([10, 20])) // 20
console.log(obterUltimaNota([8, 13, 20, 3, 14, 5])) // 5

// ------------------------------------------------------