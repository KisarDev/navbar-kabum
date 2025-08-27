/**
 * Navbar Dropdown Lateral - KaBuM Style
 * Implementa dropdown com expansão lateral de 5 níveis
 * Inspirado na navegação da KaBuM
 */

// Estrutura de dados das categorias com 5 níveis
const categoriesData = {
  hardware: {
    name: 'Hardware',
    icon: '🔧',
    image: 'https://placehold.co/300x500/0066cc/ffffff?text=Hardware',
    children: {
      coolers: {
        name: 'Coolers',
        image: 'https://placehold.co/300x500/0066cc/ffffff?text=Coolers',
        children: {
          'acessorios-cooler': {
            name: 'Acessórios para Cooler',
            image: 'https://placehold.co/300x500/0066cc/ffffff?text=Acessórios+Cooler',
            children: {
              'air-cooler': {
                name: 'Air Cooler',
                image: 'https://placehold.co/300x500/0066cc/ffffff?text=Air+Cooler',
                children: {
                  'super-air-cooler': {
                    name: 'Super Air Cooler',
                    image: 'https://placehold.co/300x500/0066cc/ffffff?text=Super+Air'
                  },
                  'tower-cooler': {
                    name: 'Tower Cooler',
                    image: 'https://placehold.co/300x500/0066cc/ffffff?text=Tower+Cooler'
                  }
                }
              },
              'almofada-termica': {
                name: 'Almofada Térmica',
                image: 'https://placehold.co/300x500/0066cc/ffffff?text=Almofada+Térmica'
              }
            }
          },
          'fan': {
            name: 'FAN',
            image: 'https://placehold.co/300x500/0066cc/ffffff?text=FAN'
          }
        }
      },
      'disco-rigido': {
        name: 'Disco Rígido (HD)',
        image: 'https://placehold.co/300x500/0066cc/ffffff?text=HD',
        children: {
          'hd-interno': {
            name: 'HD Interno',
            image: 'https://placehold.co/300x500/0066cc/ffffff?text=HD+Interno'
          },
          'hd-externo': {
            name: 'HD Externo',
            image: 'https://placehold.co/300x500/0066cc/ffffff?text=HD+Externo'
          }
        }
      },
      'placa-video': {
        name: 'Placa de Vídeo',
        image: 'https://placehold.co/300x500/0066cc/ffffff?text=Placa+de+Vídeo'
      }
    }
  },
  perifericos: {
    name: 'Periféricos',
    icon: '⌨️',
    image: 'https://placehold.co/300x500/ff6600/ffffff?text=Periféricos',
    children: {
      teclados: {
        name: 'Teclados',
        image: 'https://placehold.co/300x500/ff6600/ffffff?text=Teclados',
        children: {
          'mecanico': {
            name: 'Teclado Mecânico',
            image: 'https://placehold.co/300x500/ff6600/ffffff?text=Mecânico'
          },
          'gamer': {
            name: 'Teclado Gamer',
            image: 'https://placehold.co/300x500/ff6600/ffffff?text=Gamer'
          }
        }
      },
      mouse: {
        name: 'Mouse',
        image: 'https://placehold.co/300x500/ff6600/ffffff?text=Mouse'
      }
    }
  },
  computadores: {
    name: 'Computadores',
    icon: '💻',
    image: 'https://placehold.co/300x500/009900/ffffff?text=Computadores',
    children: {
      'pc-gamer': {
        name: 'PC Gamer',
        image: 'https://placehold.co/300x500/009900/ffffff?text=PC+Gamer'
      },
      notebook: {
        name: 'Notebook',
        image: 'https://placehold.co/300x500/009900/ffffff?text=Notebook'
      }
    }
  },
  games: {
    name: 'Games',
    icon: '🎮',
    image: 'https://placehold.co/300x500/cc0066/ffffff?text=Games',
    children: {
      playstation: {
        name: 'PlayStation',
        image: 'https://placehold.co/300x500/cc0066/ffffff?text=PlayStation'
      },
      xbox: {
        name: 'Xbox',
        image: 'https://placehold.co/300x500/cc0066/ffffff?text=Xbox'
      }
    }
  }
};

class LateralDropdown {
  constructor() {
    this.currentPath = [];
    this.isOpen = false;
    this.init();
  }

  init() {
    this.createDropdownStructure();
    this.bindEvents();
  }

  createDropdownStructure() {
    // Encontrar o dropdown container
    const dropdown = document.querySelector('#departments');
    if (!dropdown) return;

    // Limpar conteúdo existente
    dropdown.innerHTML = '';

    // Criar estrutura principal
    dropdown.innerHTML = `
      <div class="dropdown__container">
        <div class="dropdown__navigation">
          <div class="dropdown__levels"></div>
        </div>
        <div class="dropdown__sidebar">
          <img class="dropdown__sidebar-image" src="https://placehold.co/300x500/666666/ffffff?text=Departamentos" alt="Categoria">
        </div>
      </div>
    `;

    this.levelsContainer = dropdown.querySelector('.dropdown__levels');
    this.sidebarImage = dropdown.querySelector('.dropdown__sidebar-image');
  }

  bindEvents() {
    const trigger = document.querySelector('.navbar__departments-btn');
    const dropdown = document.querySelector('#departments');

    if (!trigger || !dropdown) return;

    // Abrir/fechar dropdown no clique do botão
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      this.toggleDropdown();
    });

    // Fechar ao clicar fora
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && !trigger.contains(e.target)) {
        this.closeDropdown();
      }
    });

    // Prevenir fechamento ao clicar dentro do dropdown
    dropdown.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    // Fechar com ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.closeDropdown();
        trigger.focus();
      }
    });
  }

  toggleDropdown() {
    if (this.isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  }

  openDropdown() {
    const dropdown = document.querySelector('#departments');
    dropdown.classList.add('dropdown--open');
    this.isOpen = true;
    this.currentPath = [];
    this.renderLevels();
  }

  closeDropdown() {
    const dropdown = document.querySelector('#departments');
    dropdown.classList.remove('dropdown--open');
    this.isOpen = false;
    this.currentPath = [];
    this.levelsContainer.innerHTML = '';
  }

  renderLevels() {
    if (!this.levelsContainer) return;

    // Limpar níveis existentes
    this.levelsContainer.innerHTML = '';

    // Sempre mostrar primeiro nível (categorias principais)
    this.renderLevel(0, categoriesData);

    // Renderizar níveis subsequentes baseado no path atual
    let currentData = categoriesData;
    for (let i = 0; i < this.currentPath.length; i++) {
      const categoryKey = this.currentPath[i];
      if (currentData[categoryKey] && currentData[categoryKey].children) {
        currentData = currentData[categoryKey].children;
        this.renderLevel(i + 1, currentData);
      }
    }

    // Atualizar imagem lateral
    this.updateSidebarImage();
  }

  renderLevel(levelIndex, data) {
    const levelDiv = document.createElement('div');
    levelDiv.className = `dropdown__level dropdown__level--${levelIndex}`;

    const ul = document.createElement('ul');
    ul.className = 'dropdown__category-list';

    Object.keys(data).forEach(key => {
      const category = data[key];
      const li = document.createElement('li');
      li.className = 'dropdown__category-item';
      
      // Adicionar classe se tem filhos
      if (category.children && Object.keys(category.children).length > 0) {
        li.classList.add('dropdown__category-item--has-children');
      }

      const link = document.createElement('a');
      link.href = '#';
      link.className = 'dropdown__category-link';
      
      // Adicionar ícone apenas no primeiro nível
      if (levelIndex === 0 && category.icon) {
        link.innerHTML = `
          <span class="dropdown__category-icon">${category.icon}</span>
          <span class="dropdown__category-name">${category.name}</span>
          ${category.children ? '<span class="dropdown__category-arrow">▶</span>' : ''}
        `;
      } else {
        link.innerHTML = `
          <span class="dropdown__category-name">${category.name}</span>
          ${category.children ? '<span class="dropdown__category-arrow">▶</span>' : ''}
        `;
      }

      // Event listener para clique
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.selectCategory(levelIndex, key, category);
      });

      li.appendChild(link);
      ul.appendChild(li);
    });

    levelDiv.appendChild(ul);
    this.levelsContainer.appendChild(levelDiv);
  }

  selectCategory(levelIndex, categoryKey, categoryData) {
    // Atualizar path atual
    this.currentPath = this.currentPath.slice(0, levelIndex);
    this.currentPath[levelIndex] = categoryKey;

    // Se tem filhos, renderizar próximo nível
    if (categoryData.children && Object.keys(categoryData.children).length > 0) {
      this.renderLevels();
    } else {
      // Se não tem filhos, é um item final - pode navegar para página
      console.log('Navegando para:', categoryData.name);
      // Aqui você pode adicionar navegação real
      // window.location.href = categoryData.url || '#';
    }
  }

  updateSidebarImage() {
    if (!this.sidebarImage) return;

    let currentData = categoriesData;
    let imageUrl = 'https://placehold.co/300x500/666666/ffffff?text=Departamentos';

    // Navegar pelo path para encontrar a imagem correta
    for (const categoryKey of this.currentPath) {
      if (currentData[categoryKey]) {
        const category = currentData[categoryKey];
        if (category.image) {
          imageUrl = category.image;
        }
        currentData = category.children || {};
      }
    }

    this.sidebarImage.src = imageUrl;
    this.sidebarImage.alt = this.getCurrentCategoryName() || 'Categoria';
  }

  getCurrentCategoryName() {
    if (this.currentPath.length === 0) return 'Departamentos';

    let currentData = categoriesData;
    let name = '';

    for (const categoryKey of this.currentPath) {
      if (currentData[categoryKey]) {
        name = currentData[categoryKey].name;
        currentData = currentData[categoryKey].children || {};
      }
    }

    return name;
  }
}

// Inicializar quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  new LateralDropdown();
});