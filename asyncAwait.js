// Promise
// then catch
//async await



function log(etapa){
    return console.log(etapa + new Date().toLocaleTimeString())
}

function requisicaoSimulada(nome, tempoMs = 1500, deveFalhar=false){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if (deveFalhar){
                reject(new Error(`Falham em ${nome}`))//Erro
            }else{
                resolve(`${nome} concluida em ${tempoMs}ms`)//Sucesso
            }
        },tempoMs)
    })
}


function exemploThenCatch(){
    log("1. Inicio(sem await)");

    requisicaoSimulada("Buscar Usuario",2000)//demora 2s
        .then((resultado)=>{
            log(`3. Then ${resultado}`)
        })
        .catch(()=>{
            console.log("Erro capturado com .catch" + erro.message)
        })

    log("2. Continuou o fluxo sem esperar a promise")
}


//exemploThenCatch()

async function exemploTryCatch(){
    log("1. Etapa com Async Await: ")
    try {
        const resultado = await requisicaoSimulada("Buscar Usuario ", 2000);
        log("2. Resultado obtido com await "+ resultado)
    } catch (error) {
        console.log(error.message)
    }
    log("3. So roda depois do Await ")
}

exemploTryCatch()