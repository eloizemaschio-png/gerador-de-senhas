<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gerador de Senha</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <section class="conteudo">
        <div class="conteudo-titulo">
            <img src="unlock.svg" alt="cadeado aberto">
            <h2 class="titulo-principal">Gerador de senhas</h2>
            <h3 class="titulo-secundario">Gere instantaneamente uma senha aleatória e segura</h3>
        </div>

        <div class="conteudo-senha">
            <label for="campo-senha">Senha gerada</label>
            <input name="senha" type="text" id="campo-senha" readonly>
            <button id="botao-copiar">Copiar</button>
        </div>

        <div class="parametro">
            <h3 class="parametro-titulo">Personalize sua senha</h3>
            <div class="parametro-coluna__senha">
                
                <!-- Controle de Número de Caracteres -->
                <div class="parametro-senha">
                    <h4 class="parametro-senha__titulo">Número de caracteres</h4>
                    <div class="parametro-senha-botoes">
                        <button class="parametro-senha__botao" id="btn-menos">-</button>
                        <p class="parametro-senha__texto" id="valor-tamanho">12</p>
                        <button class="parametro-senha__botao" id="btn-mais">+</button>
                    </div>
                </div>  

                <!-- Características da Senha (Checkboxes) -->
                <div class="parametro-senha">
                    <h4 class="parametro-senha__titulo">Características da senha</h4>
                    
                    <div class="parametro-item">
                        <input name="maiusculo" type="checkbox" id="maiusculo" checked> 
                        <label for="maiusculo">Letras maiúsculas</label>
                    </div>

                    <div class="parametro-item">
                        <input name="minusculo" type="checkbox" id="minusculo" checked>
                        <label for="minusculo">Letras minúsculas</label>
                    </div>

                    <div class="parametro-item">
                        <input name="numero" type="checkbox" id="numero" checked>
                        <label for="numero">Números</label>
                    </div>

                    <div class="parametro-item">
                        <input name="simbolo" type="checkbox" id="simbolo" checked>
                        <label for="simbolo">Símbolos</label>
                    </div>
                </div>

                <!-- Força da Senha e Entropia -->
                <div class="parametro-senha">
                    <h4 class="parametro-senha__titulo">Força da senha</h4>
                    <div class="forca-senha" id="forca-container">
                        <div class="barra-forca" id="barra-forca"></div>
                        <p id="texto-forca">Fraca</p>
                        <p id="texto-entropia">Entropia: 0 bits</p>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- Script JavaScript incorporado no próprio HTML -->
    <script>
        const numeroSenha = document.querySelector("#valor-tamanho");
        const botaoMenos = document.querySelector("#btn-menos");
        const botaoMais = document.querySelector("#btn-mais");
        const campoSenha = document.querySelector("#campo-senha");
        const botaoCopiar = document.querySelector("#botao-copiar");
        
        const checkboxMaiusculo = document.querySelector("#maiusculo");
        const checkboxMinusculo = document.querySelector("#minusculo");
        const checkboxNumero = document.querySelector("#numero");
        const checkboxSimbolo = document.querySelector("#simbolo");
        
        const barraForca = document.querySelector("#barra-forca");
        const textoForca = document.querySelector("#texto-forca");
        const textoEntropia = document.querySelector("#texto-entropia");

        const letrasMaiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const letrasMinusculas = 'abcdefghijklmnopqrstuvwxyz';
        const numeros = '0123456789';
        const simbolos = '!@#$%^&*()_+-=[]{}|;:,.<>?';

        let tamanhoSenha = 12;

        botaoMenos.addEventListener("click", () => {
            if (tamanhoSenha > 4) {
                tamanhoSenha--;
                numeroSenha.textContent = tamanhoSenha;
                geraSenha();
            }
        });

        botaoMais.addEventListener("click", () => {
            if (tamanhoSenha < 32) {
                tamanhoSenha++;
                numeroSenha.textContent = tamanhoSenha;
                geraSenha();
            }
        });

        botaoCopiar.addEventListener("click", () => {
            if (campoSenha.value && !campoSenha.value.includes("Selecione")) {
                navigator.clipboard.writeText(campoSenha.value);
                botaoCopiar.textContent = "Copiado!";
                setTimeout(() => {
                    botaoCopiar.textContent = "Copiar";
                }, 2000);
            }
        });

        function geraSenha() {
            let alfabeto = "";
            if (checkboxMaiusculo.checked) alfabeto += letrasMaiusculas;
            if (checkboxMinusculo.checked) alfabeto += letrasMinusculas;
            if (checkboxNumero.checked) alfabeto += numeros;
            if (checkboxSimbolo.checked) alfabeto += simbolos;

            if (alfabeto === "") {
                campoSenha.value = "Selecione ao menos um opcional!";
                limparForca();
                return;
            }

            let senha = "";
            for (let i = 0; i < tamanhoSenha; i++) {
                let numeroAleatorio = Math.floor(Math.random() * alfabeto.length);
                senha += alfabeto[numeroAleatorio];
            }
            campoSenha.value = senha;
            
            calcularEntropiaEForca(alfabeto.length, tamanhoSenha);
        }

        function calcularEntropiaEForca(tamanhoPossibilidades, comprimento) {
            if (tamanhoPossibilidades === 0 || comprimento === 0) {
                limparForca();
                return;
            }

            let entropia = comprimento * Math.log2(tamanhoPossibilidades);
            let entropiaArredondada = Math.round(entropia);
            
            textoEntropia.textContent = `Entropia: ${entropiaArredondada} bits`;

            barraForca.classList.remove("fraca", "media", "forte", "muito-forte");

            if (entropiaArredondada < 28) {
                textoForca.textContent = "Muito Fraca";
                barraForca.classList.add("fraca");
                barraForca.style.width = "25%";
            } else if (entropiaArredondada >= 28 && entropiaArredondada < 36) {
                textoForca.textContent = "Fraca";
                barraForca.classList.add("fraca");
                barraForca.style.width = "40%";
            } else if (entropiaArredondada >= 36 && entropiaArredondada < 60) {
                textoForca.textContent = "Boa / Média";
                barraForca.classList.add("media");
                barraForca.style.width = "70%";
            } else {
                textoForca.textContent = "Forte / Segura";
                barraForca.classList.add("forte");
                barraForca.style.width = "100%";
            }
        }

        function limparForca() {
            textoForca.textContent = "N/A";
            textoEntropia.textContent = "Entropia: 0 bits";
            barraForca.style.width = "0%";
        }

        const inputsCheckbox = [checkboxMaiusculo, checkboxMinusculo, checkboxNumero, checkboxSimbolo];
        inputsCheckbox.forEach(checkbox => {
            checkbox.addEventListener("change", geraSenha);
        });

        geraSenha();
    </script>
</body>
</html>