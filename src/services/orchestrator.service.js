function execute() {
    // Lógica para ejecutar el orquestador
    return;
}

async function requestData() {
    let acquisitionData = null;

    await fetch(process.env.ACQUISITION_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
    })
        .then((response) => response.json())
        .then((data) => {
            acquisitionData = {
                dataId: data.dataId,
                features: data.features,
            };
            console.log(
                "Datos recibidos del microservicio de adquisición:",
                data,
            );
        });

    return acquisitionData;
}

async function requestPrediction(acquisitionData) {
    let predictionData = null;
    // POST
    await fetch(process.env.PREDICTION_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            features: acquisitionData.features,
            meta: {
                dataId: acquisitionData.dataId,
                source: "orchestrator-service",
                correlationId: `corr-${Date.now()}`,
            },
        }),
    })
        .then((response) => response.json())
        .then((data) => {
            predictionData = data;
            console.log(
                "Datos recibidos del microservicio de predicción:",
                data,
            );
        });

    return predictionData;
}

module.exports = {
    execute,
    requestData,
    requestPrediction,
};
