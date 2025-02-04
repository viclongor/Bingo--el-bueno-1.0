let randcol;
let randnum;
let randBola;
function huecoGen(){ //funcion que genera 
    randcol = Math.floor(Math.random() * 2);
}
let cartonHueco = [ //array de 2 dimensiones que representa que casillas seran huecos
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0]
];
let cartonNumero = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0]
];
let cartonNumeroM = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0]
];
let bolaPool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89];
function cartonGenerator(){ //funciones que genera los cartones
    for(let i = 0; i<3; i++){   //bucle que modifica un array para definir que casillas estaran en blanco y cuales no (para el jugador)
        for(let j = 0; j<9; j++){
            huecoGen();
            cartonHueco[i][j] = randcol;
                    if (cartonHueco[i][j] == 0){
                        document.getElementById(`seccion${i*9+j}`).innerHTML= "";
                    } else{
                        document.getElementById(`seccion${i*9+j}`).style.color= "black";
                    }
        }
            
    }
    console.table(cartonHueco);
    for(let i = 0; i<3; i++){   //bucle que modifica un array para definir que casillas estaran en blanco y cuales no (para la maquina)
        for(let j = 0; j<9; j++){
            huecoGen();
            cartonHueco[i][j] = randcol;
                    if (cartonHueco[i][j] == 0){
                        document.getElementById(`seccionM${i*9+j}`).innerHTML= "";
                    } else{
                        document.getElementById(`seccionM${i*9+j}`).style.color= "black";
                    }
        }
            
    }
    
    for(let i = 0; i<3; i++){   //buecle que modifica otro array distinto para definir que numero va a tener cada casilla (para el jugador)
        for(let j = 0; j<9; j++){
            randnum = Math.floor(Math.random() * 10 + 10*j);
            cartonNumero[i][j] = randnum;
            if (cartonHueco[i][j] == 1) {
                document.getElementById(`seccion${i*9+j}`).innerHTML= randnum;
            }
        }
    }
    console.table(cartonNumero)
    for(let i = 0; i<3; i++){   //buecle que modifica otro array distinto para definir que numero va a tener cada casilla (para la maquina)
        for(let j = 0; j<9; j++){
            randnum = Math.floor(Math.random() * 10 + 10*j);
            cartonNumeroM[i][j] = randnum;
            if (cartonHueco[i][j] == 1) {
                document.getElementById(`seccionM${i*9+j}`).innerHTML= randnum;
            }
        }
    }
}
function GenerarBola(){ //esto hace que se creen los numeros en el historial
    PoolSice = bolaPool.length;
    randBola = Math.floor(Math.random() * PoolSice);
    bolaPool.splice(randBola,1);
    console.log(randBola);
    console.log("tamaño del Pool"+PoolSice);
    console.log(bolaPool);
    document.getElementById(`bola0`).style.color = "black";
    document.getElementById(`bola0`).innerHTML += randBola+" ";
    for(let i = 0; i<3; i++){   //buecle que tacha las casillas que coinciden con la bola (para el jugador y la maquina)
        for(let j = 0; j<9; j++){
            if (randBola == cartonNumero[i][j]){
                document.getElementById(`seccion${i*9+j}`).style.textDecoration= "line-through";
                document.getElementById(`seccion${i*9+j}`).style.backgroundColor= "grey";

            }
            if (randBola == cartonNumeroM[i][j]){
                document.getElementById(`seccionM${i*9+j}`).style.textDecoration= "line-through";
                document.getElementById(`seccionM${i*9+j}`).style.backgroundColor= "grey";

            }
        }
    }
}