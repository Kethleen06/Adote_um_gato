<script>
    const botoesAdotar = document.querySelectorAll('.card button');
    const modal = document.getElementById('formModal');
    const fechar = document.querySelector('.fechar');
    const inputPet = document.getElementById('nomePet');

    // abre o modal e preenche com o nome do gato
    botoesAdotar.forEach(botao => {
        botao.addEventListener('click', () => {
            const nomeGato = botao.parentElement.querySelector('h3').textContent;
            inputPet.value = nomeGato;
            modal.style.display = 'flex';
        });
    });

    // fecha o modal
    fechar.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // fecha se clicar fora da caixa
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // validação do formulário
    function validarForm() {
        const campos = document.querySelectorAll('#formAdocao input[required]');
        for (let campo of campos) {
            if (campo.value.trim() === '') {
                alert('Por favor, preencha todos os campos obrigatórios (*)');
                campo.focus();
                return false;
            }
        }
        alert('Formulário enviado com sucesso! 🐾');
        modal.style.display = 'none';
        return false; // impede envio real (pode mudar se quiser enviar para um servidor)
    }
</script>
