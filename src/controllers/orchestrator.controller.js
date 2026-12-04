const orchestratorService = require("../services/orchestrator.service");

function health(req, res) {
    res.status(200).json({
        status: "ok",
        service: "orchestrator-service",
    });
}

async function executions(req, res) {
    // PEDIMOS DATOS
    const acquisitionData = await orchestratorService.requestData();

    console.log(acquisitionData);

    // PEDIMOS PREDICCIONES
    const predictionData =
        await orchestratorService.requestPrediction(acquisitionData);

    // RESPONDEMOS CON LOS DATOS Y PREDICCIONES TIPO:
    //  {
    //      "dataId": "6772c1f3e2a0b12345678901",
    //      "predictionId": "ab98fa03c1d0e12345678901",
    //      "prediction": 132.7,
    //      "timestamp": "2025-11-19T10:00:02.123Z"
    // }

    res.status(200).json({
        dataId: acquisitionData.dataId,
        predictionId: predictionData.predictionId,
        prediction: predictionData.prediction,
        timestamp: new Date().toISOString(),
    });
}

module.exports = {
    health,
    executions,
};
