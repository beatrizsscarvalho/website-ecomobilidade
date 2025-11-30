// ===== FUNCIONALIDADE DAS BOLEIAS =====
document.addEventListener('DOMContentLoaded', () => {
  // Verificar se estamos na página de criar boleias
  if (window.location.pathname.includes('criar-boleias')) {
    // Dados de exemplo (substituir por chamadas à API real)
    let boleias = [
      {
        id: 1,
        origem: 'Lisboa',
        destino: 'Porto',
        data: '2025-06-15',
        hora: '08:00',
        preco: 12,
        lugares: 2,
        motorista: 'Miguel S.',
        rating: 4.5,
        reviews: 12,
        avatar: 'Imagens/avatar1.jpg'
      },
      {
        id: 2,
        origem: 'Coimbra',
        destino: 'Faro',
        data: '2025-06-18',
        hora: '14:30',
        preco: 15,
        lugares: 3,
        motorista: 'Ana R.',
        rating: 4.0,
        reviews: 8,
        avatar: 'Imagens/avatar2.jpg'
      },
      {
        id: 3,
        origem: 'Braga',
        destino: 'Viseu',
        data: '2025-06-20',
        hora: '07:15',
        preco: 10,
        lugares: 1,
        motorista: 'Pedro M.',
        rating: 5.0,
        reviews: 5,
        avatar: 'Imagens/avatar3.jpg'
      }
    ];

    // Elementos do DOM
    const filterButtons = document.querySelectorAll('.filter-options .btn');
    const rideCardsContainer = document.querySelector('.ride-cards');
    const searchInput = document.querySelector('.search-rides input');
    const searchButton = document.querySelector('.search-rides .btn');
    const createRideForm = document.querySelector('.event-form');

    // Função para renderizar as boleias
    function renderRides(filteredBoleias = boleias) {
      rideCardsContainer.innerHTML = '';
      filteredBoleias.forEach(boleia => {
        const rideCard = document.createElement('div');
        rideCard.className = 'ride-card';
        // Determinar se a boleia é hoje, amanhã ou próxima semana
        const today = new Date();
        const rideDate = new Date(boleia.data);
        const diffDays = Math.floor((rideDate - today) / (1000 * 60 * 60 * 24));
        let dateCategory;
        if (diffDays === 0) dateCategory = 'hoje';
        else if (diffDays === 1) dateCategory = 'amanha';
        else if (diffDays <= 7) dateCategory = 'proxima-semana';
        rideCard.dataset.dateCategory = dateCategory;

        rideCard.innerHTML = `
          <div class="ride-info">
            <div class="ride-route">
              <span class="from">${boleia.origem}</span>
              <i class="fas fa-arrow-right"></i>
              <span class="to">${boleia.destino}</span>
            </div>
            <div class="ride-details">
              <p><i class="far fa-calendar-alt"></i> ${formatDate(boleia.data)}</p>
              <p><i class="far fa-clock"></i> ${boleia.hora}</p>
              <p><i class="fas fa-euro-sign"></i> ${boleia.preco} por pessoa</p>
              <p><i class="fas fa-user"></i> ${boleia.lugares} ${boleia.lugares === 1 ? 'lugar disponível' : 'lugares disponíveis'}</p>
            </div>
            <div class="ride-driver">
              <img src="${boleia.avatar}" alt="Condutor" class="driver-avatar">
              <span>${boleia.motorista}</span>
              <div class="rating">
                ${renderStars(boleia.rating)}
                <span>${boleia.rating.toFixed(1)} (${boleia.reviews})</span>
              </div>
            </div>
          </div>
          <div class="ride-actions">
            <button class="btn btn-primary" data-id="${boleia.id}" data-action="aderir">Aderir</button>
            <button class="btn btn-outline" data-id="${boleia.id}" data-action="detalhes">Detalhes</button>
          </div>
        `;
        rideCardsContainer.appendChild(rideCard);
      // Atualizar contador de boleias
      document.querySelector('.rides-list .badge').textContent = filteredBoleias.length;
      // Adicionar event listeners aos novos botões
      addRideActionListeners();
    }

    // Função auxiliar para formatar data
    function formatDate(dateString) {
      const options = { day: 'numeric', month: 'long', year: 'numeric' };
      return new Date(dateString).toLocaleDateString('pt-PT', options);
    }

    // Função auxiliar para renderizar estrelas de avaliação
    function renderStars(rating) {
      let stars = '';
      const fullStars = Math.floor(rating);
      const hasHalfStar = rating % 1 >= 0.5;
      for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
      }
      if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
      }
      const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
      for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
      }
      return stars;
    }

    // Função para filtrar boleias por período
    function filterRidesByPeriod(period) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return boleias.filter(boleia => {
        const rideDate = new Date(boleia.data);
        switch (period) {
          case 'hoje':
            return rideDate.toDateString() === today.toDateString();
          case 'amanha':
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            return rideDate.toDateString() === tomorrow.toDateString();
          case 'proxima-semana':
            const nextWeek = new Date(today);
            nextWeek.setDate(nextWeek.getDate() + 7);
            return rideDate >= today && rideDate <= nextWeek;
          default:
            return true;
        }
      });
    }

    // Função para filtrar boleias por texto de pesquisa
    function searchRides(query) {
      if (!query) return boleias;
      const lowerQuery = query.toLowerCase();
      return boleias.filter(boleia => 
        boleia.origem.toLowerCase().includes(lowerQuery) ||
        boleia.destino.toLowerCase().includes(lowerQuery) ||
        boleia.motorista.toLowerCase().includes(lowerQuery)
      );
    }

    // Função para adicionar event listeners aos botões de ação
    function addRideActionListeners() {
      document.querySelectorAll('[data-action="aderir"]').forEach(btn => {
        btn.addEventListener('click', handleAderir);
      });
      document.querySelectorAll('[data-action="detalhes"]').forEach(btn => {
        btn.addEventListener('click', handleDetalhes);
      });
    }

    // Handler para o botão Aderir
    function handleAderir(e) {
      const rideId = parseInt(e.target.dataset.id);
      const ride = boleias.find(b => b.id === rideId);
      if (!ride) return;
      // Verificar se o usuário está logado
      const user = localStorage.getItem('user');
      if (!user) {
        alert('Por favor, faça login para aderir a uma boleia.');
        window.location.href = 'login.html';
        return;
      }
      // Verificar se há lugares disponíveis
      if (ride.lugares <= 0) {
        alert('Não há lugares disponíveis nesta boleia.');
        return;
      }
      // Confirmar adesão
      if (confirm(Deseja aderir à boleia de ${ride.origem} para ${ride.destino} no dia ${formatDate(ride.data)}?)) {
        // Simular redução de lugares disponíveis
        ride.lugares -= 1;
        // Atualizar a exibição
        renderRides();
        // Aqui poderias fazer uma chamada à API para registrar a adesão
        alert('Adesão confirmada! Entre em contato com o motorista para combinar detalhes.');
      }
    }

    // Handler para o botão Detalhes
    function handleDetalhes(e) {
      const rideId = parseInt(e.target.dataset.id);
      const ride = boleias.find(b => b.id === rideId);
      if (!ride) return;
      // Mostrar modal com detalhes (simplificado)
      alert(`Detalhes da Boleia:
Origem: ${ride.origem}
Destino: ${ride.destino}
Data: ${formatDate(ride.data)} às ${ride.hora}
Preço: €${ride.preco}
Lugares disponíveis: ${ride.lugares}
Motorista: ${ride.motorista}
Avaliação: ${ride.rating.toFixed(1)} (${ride.reviews} avaliações)`);
    }

    // Handler para o formulário de criar boleia
    if (createRideForm) {
      createRideForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Verificar se o usuário está logado
        const user = localStorage.getItem('user');
        if (!user) {
          alert('Por favor, faça login para criar uma boleia.');
          window.location.href = 'login.html';
          return;
        }
        // Obter dados do formulário
        const origem = document.getElementById('event-title').value.split(' para ')[0] || '';
        const destino = document.getElementById('event-title').value.split(' para ')[1] || '';
        const data = document.getElementById('event-date').value;
        const hora = document.getElementById('event-time').value;
        const preco = Number(document.getElementById('event-preco').value);
        const lugares = Number(document.getElementById('event-max').value);

        // Criar nova boleia
        const userObj = JSON.parse(user);
        const novaBoleia = {
          id: boleias.length + 1,
          origem,
          destino,
          data,
          hora,
          preco,
          lugares,
          motorista: userObj.nome ? userObj.nome + (userObj.apelido ? ' ' + userObj.apelido : '') : 'Novo Motorista',
          rating: 5.0, // Novo motorista começa com rating máximo
          reviews: 0,
          avatar: userObj.fotoPerfil || 'Imagens/fotoperfil.jpeg'
        };
        // Adicionar à lista de boleias
        boleias.push(novaBoleia);
        // Renderizar novamente as boleias
        renderRides();
        // Resetar formulário
        createRideForm.reset();
        // Mostrar mensagem de sucesso
        alert('Boleia criada com sucesso!');
      });
    }

    // Event listeners para os botões de filtro
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Ativar/desativar botão
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        // Filtrar boleias
        let filteredBoleias = [];
        const filterText = button.textContent.toLowerCase();
        if (filterText.includes('hoje')) {
          filteredBoleias = filterRidesByPeriod('hoje');
        } else if (filterText.includes('amanhã') || filterText.includes('amanha')) {
          filteredBoleias = filterRidesByPeriod('amanha');
        } else if (filterText.includes('semana')) {
          filteredBoleias = filterRidesByPeriod('proxima-semana');
        } else {
          filteredBoleias = boleias;
        }
        renderRides(filteredBoleias);
      });
    });

    // Event listener para a pesquisa
    searchButton.addEventListener('click', () => {
      const query = searchInput.value.trim();
      const filteredBoleias = searchRides(query);
      renderRides(filteredBoleias);
    });

    // Permitir pesquisa ao pressionar Enter
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        const filteredBoleias = searchRides(query);
        renderRides(filteredBoleias);
      }
    });

    // Renderizar boleias inicialmente
    renderRides();
  }
});