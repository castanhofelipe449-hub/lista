/**
 * DOCUMENTAÇÃO PASSO A PASSO:
 * 1. Mapeamos os elementos do HTML para variáveis JS.
 * 2. Criamos uma função para criar o elemento da tarefa.
 * 3. Adicionamos "Escutadores de Eventos" (Listeners).
 */

const taskInput = document.getElementById( 'task-input' );
const addBtn = document.getElementById( 'add-task-btn' );
const taskList = document.getElementById( 'tasklist' );

//função principal para adicionar tarefas
function addtask() {
    const text = taskInput.value.trim(); //trim remove espaços extras

    if ( text === '' ) {    
        alert("Por favor, insira uma tarefa válida."); //alerta para tarefa vazia 
        return;
        }

    //criar elemento LI(item da lista)
    const li = document.createElement( 'li' );

    //definir o conteudo interno do LI
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">Apagar</button> 
    `;

    //evento para marcar como comcluida ao clicar no texto
    li.querySelector('span').addEventListener('click', function() {
        li.classList.toggle('completed');
    });

    //evento para apagar a tarefa ao clicar no botão 
    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.remove();
    });

    //adicionar o LI criado a lista UL
    taskList.appendChild(li);

    //limpar input e voltar a atenção para ele 
    taskInput.value = '';
    taskInput.focus();

}
//executar o click no botão
addBtn.addEventListener('click', addtask);

//Executar tecla enter no teclado
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addtask();
    }
});
