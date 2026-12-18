let video;
let featureExtractor;
let clasificador;
let imgMasc = 0;
let imgNoMasc = 0;
let perdida = 0;

function setup() {
    noCanvas();
    video = createCapture(VIDEO);
    video.parent("contenedorVideo");
    featureExtractor = ml5.featureExtractor("MobileNet", modeloListo);
    clasificador = featureExtractor.classification(video, videoListo);
    cargabotones();
}

function modeloListo() {
    select("#estadoModelo").html("Modelo Cargado!");
}

function videoListo() {
    select("#estadoVideo").html("Video Cargado!");
}

function cargabotones() {
    let botonA = select("#btnMascarilla");
    botonA.mousePressed(function () {
        console.log("Botón con mascarilla presionado");
        clasificador.addImage('con_mascarilla');
        select("#sumaMascarilla").html(++imgMasc);
    });

    let botonB = select("#btnNoMascarilla");
    botonB.mousePressed(function () {
        console.log("Botón sin mascarilla presionado");
        clasificador.addImage('sin_mascarilla');
        select("#sumaNoMascarilla").html(++imgNoMasc);
    });

    let botonEnt = select("#btnEntrenar");
    botonEnt.mousePressed(function () {
        console.log("Botón entrenar presionado");
        clasificador.train(function (vperdida) {
            if (vperdida) {
                perdida = vperdida;
                select("#perdida").html("Pérdida: " + perdida);
            } else {
                select("#perdida").html("Entrenamiento terminado con una pérdida de: " + perdida);
            }
        });
    });

    let botonPred = select("#btnPredecir");
    botonPred.mousePressed(function () {
        console.log("Botón predecir presionado");
        clasificador.classify(muestraResultado);
    });
}

function muestraResultado(err, res) {
    if (err) {
        console.error(err);
        return;
    }
    console.log(res);
    select("#result").html(res);
    clasificador.classify(muestraResultado);
}
