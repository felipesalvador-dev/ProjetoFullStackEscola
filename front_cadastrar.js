/* id = "nome"
id = "cpf"
id = "cep"
id = "uf"
id = "rua"
id = "Numero"
id = "complemento"
*/

// let botao = document.getElementById("btnCadastrar");
// botao.addEventListener("click",()=>{
//     resp = document.getElementById("r");
//     let resp =document.getElementById("r")
//     let nomeDigitado = document.getElementById("nome").value;
//     resp.innerHTML = nomeDigitado;
// });


const frmCadastro = document.getElementById("frmCadastro");
const inputnome = document.getElementById("nome");
const inputcpf = document.getElementById("cpf");
const inputcep = document.getElementById("cep");
const inputuf = document.getElementById("uf");
const inputrua = document.getElementById("rua");
const inputnumero = document.getElementById("numero");
const inputcomplemento = document.getElementById("complemento");

async function salvar(e){
    e.preventDefault();
    console.log("Botão funcionando")
    let nome = inputnome.value
    let cpf = inputcpf.value
    let cep = inputcep.value
    let uf = inputuf.value
    let rua = inputrua.value
    let numero = inputnumero.value
    let complemento = inputcomplemento.value

    let novoAluno = {
        nome,cpf,cep,uf,rua,numero,complemento
    }
        console.log(novoAluno)

}

try {
    const resposta = await fetch(API,{
        method: "POST",
        body: novoAluno,
        headers: {"Content-Type" : "application/json"}
    });
    resposta.status === 201 ? window.location.href="index.html" : console.log("Erro ao cadastrar")

} catch (error) {
  console.error(error)  
}

frmCadastro.addEventListener("submit", salvar)