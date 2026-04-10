document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('agendamento-form');
    const listaAgendamentosDiv = document.getElementById('lista-agendamentos');
    const nomeInput = document.getElementById('nome');
    const dataInput = document.getElementById('data');
    const horaInput = document.getElementById('hora');
    const tipoInput = document.getElementById('tipo');

    // Função para buscar agendamentos do localStorage
    const getAgendamentos = () => {
        return JSON.parse(localStorage.getItem('agendamentos')) || [];
    };

    // Função para salvar agendamentos no localStorage
    const saveAgendamentos = (agendamentos) => {
        localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
    };

    // Função para exibir os agendamentos na página
    const displayAgendamentos = () => {
        const agendamentos = getAgendamentos();
        // Limpa a lista atual antes de adicionar os itens atualizados
        // Mantém o título H2
        const titulo = listaAgendamentosDiv.querySelector('h2');
        listaAgendamentosDiv.innerHTML = ''; // Limpa tudo
        if (titulo) {
            listaAgendamentosDiv.appendChild(titulo); // Readiciona o título
        }

        if (agendamentos.length === 0) {
            const p = document.createElement('p');
            p.textContent = 'Nenhum agendamento encontrado.';
            p.style.textAlign = 'center';
            p.style.color = '#fff';
            p.style.fontFamily = '"Roboto Condensed", sans-serif';
            listaAgendamentosDiv.appendChild(p);
            return;
        }

        agendamentos.forEach(agendamento => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('agendamento-item');

            // Formata a data para dd/mm/yyyy
            const dataFormatada = new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR');

            itemDiv.innerHTML = `
                <p><strong>Nome:</strong> ${agendamento.nome}</p>
                <p><strong>Data:</strong> ${dataFormatada}</p>
                <p><strong>Hora:</strong> ${agendamento.hora}</p>
                <p><strong>Tipo:</strong> ${agendamento.tipo}</p>
            `;

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Apagar';
            deleteButton.onclick = () => deleteAgendamento(agendamento.id);

            itemDiv.appendChild(deleteButton);
            listaAgendamentosDiv.appendChild(itemDiv);
        });
    };

    // Função para adicionar um novo agendamento
    const addAgendamento = (e) => {
        e.preventDefault(); // Previne o envio padrão do formulário

        const nome = nomeInput.value.trim();
        const data = dataInput.value;
        const hora = horaInput.value;
        const tipo = tipoInput.value;

        if (!nome || !data || !hora || !tipo) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        const novoAgendamento = {
            id: Date.now(), // ID único baseado no timestamp
            nome,
            data,
            hora,
            tipo
        };

        const agendamentos = getAgendamentos();
        agendamentos.push(novoAgendamento);
        saveAgendamentos(agendamentos);

        // Limpa o formulário
        form.reset();
        tipoInput.value = ""; // Garante que o select volte ao placeholder

        // Atualiza a lista exibida
        displayAgendamentos();

        // Feedback visual (opcional)
        // alert('Agendamento realizado com sucesso!');
    };

    // Função para apagar um agendamento
    const deleteAgendamento = (id) => {
        let agendamentos = getAgendamentos();
        agendamentos = agendamentos.filter(agendamento => agendamento.id !== id);
        saveAgendamentos(agendamentos);
        displayAgendamentos();
    };

    // Adiciona o listener para o envio do formulário
    form.addEventListener('submit', addAgendamento);

    // Exibe os agendamentos existentes ao carregar a página
    displayAgendamentos();
});