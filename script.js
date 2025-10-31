
let funcionarios = [];
let proximoId = 1;
let idEdicao = null; // Para controlar qual funcionário está sendo editado


/**
 * Classe Funcionario
 * Inclui construtor, métodos de acesso (get/set) e método toString().
 */
class Funcionario {
    constructor(id, nome, idade, cargo, salario) {
        this._id = id;
        this._nome = nome;
        this._idade = idade;
        this._cargo = cargo;
        this._salario = salario;
    }

   
    get id() { return this._id; }
    get nome() { return this._nome; }
    get idade() { return this._idade; }
    get cargo() { return this._cargo; }
    get salario() { return this._salario; }

   
    set nome(novoNome) { this._nome = novoNome; }
    set idade(novaIdade) { this._idade = novaIdade; }
    set cargo(novoCargo) { this._cargo = novoCargo; }
    set salario(novoSalario) { this._salario = novoSalario; }

    /**
     * Retorna uma string formatada com os dados do funcionário.
     * @returns {string}
     */
    toString = () => {
        return `ID: ${this._id}, Nome: ${this._nome}, Idade: ${this._idade}, Cargo: ${this._cargo}, Salário: R$ ${this._salario.toFixed(2)}`;
    }
}

/**
 * Adiciona ou atualiza um funcionário na lista.
 * @param {Funcionario} funcionario - O objeto Funcionario a ser salvo.
 */
const salvarFuncionario = (funcionario) => {
    if (funcionario.id) {
        // Atualização (Update)
        const index = funcionarios.findIndex(f => f.id === funcionario.id);
        if (index !== -1) {
            // Atualiza o funcionário na lista com os novos dados
            funcionarios[index] = funcionario;
        }
    } else {
        // Cadastro (Create)
        funcionario._id = proximoId++;
        funcionarios.push(funcionario);
    }
    renderizarTabela();
}

/**
 * Renderiza a tabela de funcionários no HTML.
 */
const renderizarTabela = () => {
    const tbody = document.querySelector('#tabelaFuncionarios tbody');
    tbody.innerHTML = ''; // Limpa o conteúdo anterior

    funcionarios.forEach(funcionario => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${funcionario.id}</td>
            <td>${funcionario.nome}</td>
            <td>${funcionario.idade}</td>
            <td>${funcionario.cargo}</td>
            <td>R$ ${funcionario.salario.toFixed(2)}</td>
            <td>
                <button onclick="carregarParaEdicao(${funcionario.id})">Editar</button>
                <button onclick="removerFuncionario(${funcionario.id})">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}


/**
 * Carrega os dados de um funcionário no formulário para edição.
 * @param {number} id - O ID do funcionário a ser editado.
 */
function carregarParaEdicao(id) {
    // Busca o funcionário usando find
    const funcionario = funcionarios.find(f => f.id === id);
    if (funcionario) {
        document.getElementById('idFuncionario').value = funcionario.id;
        document.getElementById('nome').value = funcionario.nome;
        document.getElementById('idade').value = funcionario.idade;
        document.getElementById('cargo').value = funcionario.cargo;
        document.getElementById('salario').value = funcionario.salario;

        // Altera o estado do formulário para edição
        document.getElementById('btnCadastrar').textContent = 'Atualizar';
        document.getElementById('btnCancelar').style.display = 'inline';
        idEdicao = id;
    }
}

/**
 * Remove um funcionário da lista.
 * @param {number} id - O ID do funcionário a ser removido.
 */
function removerFuncionario(id) {
    // Filtra a lista, removendo o funcionário com o ID correspondente
    funcionarios = funcionarios.filter(f => f.id !== id);
    renderizarTabela();
}

/**
 * Limpa o formulário e retorna ao estado de cadastro.
 */
const cancelarEdicao = () => {
    document.getElementById('formFuncionario').reset();
    document.getElementById('idFuncionario').value = '';
    document.getElementById('btnCadastrar').textContent = 'Cadastrar';
    document.getElementById('btnCancelar').style.display = 'none';
    idEdicao = null;
}


/**
 * Manipula o envio do formulário (usando função anônima no addEventListener).
 */
document.getElementById('formFuncionario').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página

    const id = document.getElementById('idFuncionario').value ? parseInt(document.getElementById('idFuncionario').value) : null;
    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const cargo = document.getElementById('cargo').value;
    const salario = parseFloat(document.getElementById('salario').value);

    // Cria ou atualiza o objeto Funcionario
    let funcionario;
    if (id) {
        // Atualiza o objeto existente na lista (para usar o setter)
        funcionario = funcionarios.find(f => f.id === id);
        if (funcionario) {
            funcionario.nome = nome;
            funcionario.idade = idade;
            funcionario.cargo = cargo;
            funcionario.salario = salario;
            salvarFuncionario(funcionario); // Chama salvar para renderizar
        }
    } else {
        // Novo funcionário
        funcionario = new Funcionario(null, nome, idade, cargo, salario);
        salvarFuncionario(funcionario);
    }

    // Limpa o formulário e retorna ao estado de cadastro
    cancelarEdicao();
});

// Associa a função cancelarEdicao ao botão de cancelar (usando arrow function)
document.getElementById('btnCancelar').onclick = () => cancelarEdicao();


const resultadoRelatorioDiv = document.getElementById('resultadoRelatorio');


const relatorioSalarioAlto = () => {
    // Arrow function com filter
    const filtrados = funcionarios.filter(f => f.salario > 5000);

    let html = '<h3>Funcionários com Salário > R$ 5000:</h3>';
    if (filtrados.length > 0) {
        html += '<ul>';
        // Arrow function com map para formatar a lista
        html += filtrados.map(f => `<li>${f.toString()}</li>`).join('');
        html += '</ul>';
    } else {
        html += '<p>Nenhum funcionário encontrado com salário superior a R$ 5000.</p>';
    }
    resultadoRelatorioDiv.innerHTML = html;
}


const relatorioMediaSalario = () => {
    let html = '<h3>Média Salarial:</h3>';

    if (funcionarios.length > 0) {
        // Arrow function com reduce para somar os salários
        const somaSalarios = funcionarios.reduce((total, f) => total + f.salario, 0);
        const media = somaSalarios / funcionarios.length;

        html += `<p>Total de Funcionários: ${funcionarios.length}</p>`;
        html += `<p>Soma dos Salários: R$ ${somaSalarios.toFixed(2)}</p>`;
        html += `<p>Média Salarial: <strong>R$ ${media.toFixed(2)}</strong></p>`;
    } else {
        html += '<p>Não há funcionários cadastrados para calcular a média salarial.</p>';
    }
    resultadoRelatorioDiv.innerHTML = html;
}


const relatorioCargosUnicos = () => {
    let html = '<h3>Cargos Únicos:</h3>';

    if (funcionarios.length > 0) {
        // Arrow function com map para extrair todos os cargos
        const todosCargos = funcionarios.map(f => f.cargo);
        // Cria um Set para obter apenas os cargos únicos
        const cargosUnicos = new Set(todosCargos);

        html += '<ul>';
        // Converte o Set de volta para Array e usa map para formatar a lista
        html += Array.from(cargosUnicos).map(cargo => `<li>${cargo}</li>`).join('');
        html += '</ul>';
    } else {
        html += '<p>Não há funcionários cadastrados.</p>';
    }
    resultadoRelatorioDiv.innerHTML = html;
}


const relatorioNomesMaiusculo = () => {
    let html = '<h3>Nomes em Maiúsculo:</h3>';

    if (funcionarios.length > 0) {
        // Arrow function com map para transformar os nomes em maiúsculo
        const nomesMaiusculos = funcionarios.map(f => f.nome.toUpperCase());

        html += '<ul>';
        html += nomesMaiusculos.map(nome => `<li>${nome}</li>`).join('');
        html += '</ul>';
    } else {
        html += '<p>Não há funcionários cadastrados.</p>';
    }
    resultadoRelatorioDiv.innerHTML = html;
}


document.getElementById('btnRelatorioSalario').onclick = relatorioSalarioAlto;
document.getElementById('btnRelatorioMedia').onclick = relatorioMediaSalario;
document.getElementById('btnRelatorioCargos').onclick = relatorioCargosUnicos;
document.getElementById('btnRelatorioNomes').onclick = relatorioNomesMaiusculo;


funcionarios.push(new Funcionario(proximoId++, 'Alice Silva', 30, 'Desenvolvedora', 6500.00));
funcionarios.push(new Funcionario(proximoId++, 'Bruno Costa', 25, 'Designer', 4800.50));
funcionarios.push(new Funcionario(proximoId++, 'Carla Dias', 45, 'Gerente', 12000.00));
funcionarios.push(new Funcionario(proximoId++, 'Daniel Souza', 22, 'Estagiário', 1500.00));
funcionarios.push(new Funcionario(proximoId++, 'Alice Silva', 30, 'Desenvolvedora', 6500.00)); // Duplicado para teste de cargo único

// Renderiza a tabela inicial
renderizarTabela();
