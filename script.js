document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Smooth Scroll para links internos
    // Permite que ao clicar em "Conheça-nos", a página deslize suavemente
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Fechar menu hamburguer ao clicar em um link (Melhoria UX Mobile)
    const navLinks = document.querySelectorAll('.nav-item .nav-link');
    const menuToggle = document.getElementById('navbarNav');
    const bsCollapse = new bootstrap.Collapse(menuToggle, {toggle: false});

    navLinks.forEach((l) => {
        l.addEventListener('click', () => {
            // Verifica se o menu está aberto (classe 'show') antes de tentar fechar
            if (menuToggle.classList.contains('show')) {
                bsCollapse.hide();
            }
        });
    });

    // 3. Inicialização de Tooltips ou Popovers do Bootstrap (se necessário futuramente)
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    console.log("Don Basilico Script Carregado com Sucesso.");
});











/**
 * Arquivo: script.js
 * Adiciona funcionalidade para exibir o "label" no campo vazio,
 * simulando o efeito do layout de maneira mais interativa.
 */

document.addEventListener("DOMContentLoaded", () => {
  console.log(
    "Site Don Basílico carregado. Funcionalidade de formulário ativa."
  );

  // Seleciona todos os campos de formulário que têm o estilo personalizado
  const formFields = document.querySelectorAll(".form-field");

  formFields.forEach((field) => {
    // Usa o texto do label (que está oculto pelo CSS) como placeholder interativo
    const labelText = field.previousElementSibling.textContent.trim();
    field.setAttribute("placeholder", labelText);

    // Adiciona um listener para lidar com a submissão do formulário
    field.closest("form").addEventListener("submit", function (e) {
      e.preventDefault();

      // Aqui você adicionaria a lógica para enviar os dados para o servidor

      // Exemplo de feedback (pode ser substituído por um modal)
      alert("Reserva enviada com sucesso! Aguarde a confirmação.");

      // Opcional: Limpar o formulário
      // this.reset();
    });
  });

  // Este JS garante que mesmo que o CSS falhe, o label aparece como placeholder.
  // E garante que o botão de RESERVAR faça algo ao ser clicado.
});

/**
 * Arquivo: script.js
 * * Este arquivo está atualmente vazio, pois a maior parte da interatividade (como o menu hamburger
 * e o layout responsivo) é gerenciada pelo Bootstrap (index.html).
 * * Se no futuro for adicionado:
 * - Um carrossel de imagens dinâmico.
 * - Validação de formulário de reservas.
 * - Efeitos de rolagem (scroll).
 * * ... o código JavaScript deve ser inserido aqui.
 */

document.addEventListener("DOMContentLoaded", () => {
  console.log(
    "Site Don Basílico carregado. Pronto para receber novas funcionalidades JS!"
  );

  // Exemplo: Adicionar um listener simples ao botão de reserva
  const reservationButton = document.querySelector(".btn-reservation");
  if (reservationButton) {
    reservationButton.addEventListener("click", (e) => {
      // e.preventDefault(); // Descomente para evitar que o botão recarregue a página
      console.log("Botão 'FAZER MINHA RESERVA' clicado!");
      // Aqui você adicionaria o código para abrir um modal de reserva ou redirecionar.
    });
  }
});