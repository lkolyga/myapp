// Main Application JavaScript

// Navigation handling
document.addEventListener('DOMContentLoaded', function() {
  // Initialize navigation
  initNavigation();

  // Initialize quick actions
  initQuickActions();

  // Initialize search
  initSearch();

  // Initialize notifications
  initNotifications();

  // Load initial data
  loadDashboardData();
});

// Navigation Management
function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');

  navItems.forEach(item => {
    item.addEventListener('click', function() {
      const viewName = this.getAttribute('data-view');
      switchView(viewName);

      // Update active state
      navItems.forEach(nav => nav.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

function switchView(viewName) {
  // Hide all views
  const views = document.querySelectorAll('.view');
  views.forEach(view => view.classList.remove('active'));

  // Show selected view
  const targetView = document.getElementById(`${viewName}-view`);
  if (targetView) {
    targetView.classList.add('active');

    // Load view-specific data
    loadViewData(viewName);
  }
}

// Quick Actions
function initQuickActions() {
  const actionButtons = document.querySelectorAll('.action-btn');

  actionButtons.forEach(button => {
    button.addEventListener('click', function() {
      const action = this.getAttribute('data-action');
      handleQuickAction(action);
    });
  });

  // Create instance button
  const createInstanceBtn = document.getElementById('create-instance-btn');
  if (createInstanceBtn) {
    createInstanceBtn.addEventListener('click', () => showCreateDialog('instance'));
  }

  // Create bucket button
  const createBucketBtn = document.getElementById('create-bucket-btn');
  if (createBucketBtn) {
    createBucketBtn.addEventListener('click', () => showCreateDialog('bucket'));
  }

  // Create VPC button
  const createVpcBtn = document.getElementById('create-vpc-btn');
  if (createVpcBtn) {
    createVpcBtn.addEventListener('click', () => showCreateDialog('vpc'));
  }

  // Create database button
  const createDbBtn = document.getElementById('create-db-btn');
  if (createDbBtn) {
    createDbBtn.addEventListener('click', () => showCreateDialog('database'));
  }

  // Create user button
  const createUserBtn = document.getElementById('create-user-btn');
  if (createUserBtn) {
    createUserBtn.addEventListener('click', () => showCreateDialog('user'));
  }
}

function handleQuickAction(action) {
  console.log('Quick action:', action);

  switch(action) {
    case 'create-instance':
      showCreateDialog('instance');
      break;
    case 'create-bucket':
      showCreateDialog('bucket');
      break;
    case 'create-vpc':
      showCreateDialog('vpc');
      break;
    case 'create-database':
      showCreateDialog('database');
      break;
    case 'create-user':
      showCreateDialog('user');
      break;
    default:
      showNotification('Feature coming soon', 'info');
  }
}

function showCreateDialog(resourceType) {
  // In a real application, this would open a modal dialog
  showNotification(`Create ${resourceType} dialog would open here`, 'info');
  console.log(`Creating ${resourceType}...`);
}

// Search functionality
function initSearch() {
  const searchInput = document.querySelector('.search-box input');

  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      const query = e.target.value.toLowerCase();
      performSearch(query);
    });
  }
}

function performSearch(query) {
  if (query.length < 2) return;

  console.log('Searching for:', query);
  // In a real application, this would search through resources
  // and display results
}

// Notifications
function initNotifications() {
  const bellIcon = document.querySelector('.fa-bell');

  if (bellIcon) {
    bellIcon.addEventListener('click', function() {
      showNotification('No new notifications', 'info');
    });
  }
}

function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Style the notification
  Object.assign(notification.style, {
    position: 'fixed',
    top: '80px',
    right: '20px',
    padding: '1rem 1.5rem',
    borderRadius: '8px',
    background: type === 'success' ? '#10b981' :
                type === 'error' ? '#ef4444' :
                type === 'warning' ? '#f59e0b' : '#3b82f6',
    color: 'white',
    fontWeight: '500',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: '9999',
    animation: 'slideIn 0.3s ease-out'
  });

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Data Loading Functions
function loadDashboardData() {
  console.log('Loading dashboard data...');
  // In a real application, this would fetch data from the backend

  // Simulate API call
  setTimeout(() => {
    updateDashboardStats();
  }, 500);
}

function loadViewData(viewName) {
  console.log(`Loading data for ${viewName} view...`);
  // In a real application, this would fetch view-specific data

  switch(viewName) {
    case 'instances':
      loadInstancesData();
      break;
    case 'object-storage':
      loadStorageData();
      break;
    case 'vpc':
      loadVpcData();
      break;
    case 'sql':
      loadDatabaseData();
      break;
    case 'metrics':
      loadMetricsData();
      break;
    case 'iam':
      loadIamData();
      break;
  }
}

function updateDashboardStats() {
  // Animate stat cards on load
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';

      setTimeout(() => {
        card.style.transition = 'all 0.5s ease-out';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    }, index * 100);
  });
}

function loadInstancesData() {
  console.log('Loading instances...');
  // Fetch instances from API
  fetch('/api/instances')
    .then(response => response.json())
    .then(data => {
      console.log('Instances loaded:', data);
    })
    .catch(error => {
      console.log('Using mock data for instances');
    });
}

function loadStorageData() {
  console.log('Loading storage data...');
  // Fetch storage from API
  fetch('/api/storage')
    .then(response => response.json())
    .then(data => {
      console.log('Storage data loaded:', data);
    })
    .catch(error => {
      console.log('Using mock data for storage');
    });
}

function loadVpcData() {
  console.log('Loading VPC data...');
  // Fetch VPC data from API
  fetch('/api/vpc')
    .then(response => response.json())
    .then(data => {
      console.log('VPC data loaded:', data);
    })
    .catch(error => {
      console.log('Using mock data for VPC');
    });
}

function loadDatabaseData() {
  console.log('Loading database data...');
  // Fetch database data from API
  fetch('/api/databases')
    .then(response => response.json())
    .then(data => {
      console.log('Database data loaded:', data);
    })
    .catch(error => {
      console.log('Using mock data for databases');
    });
}

function loadMetricsData() {
  console.log('Loading metrics...');
  // In a real application, this would load real-time metrics
  // and render charts using a library like Chart.js or D3.js

  // Simulate real-time updates
  setInterval(() => {
    updateMetrics();
  }, 5000);
}

function loadIamData() {
  console.log('Loading IAM data...');
  // Fetch IAM users from API
  fetch('/api/iam/users')
    .then(response => response.json())
    .then(data => {
      console.log('IAM data loaded:', data);
    })
    .catch(error => {
      console.log('Using mock data for IAM');
    });
}

function updateMetrics() {
  // Update metrics in real-time
  const metrics = {
    cpu: Math.floor(Math.random() * 40) + 30,
    memory: Math.floor(Math.random() * 30) + 50,
    networkIn: (Math.random() * 2 + 1).toFixed(1),
    networkOut: (Math.random() * 2 + 0.5).toFixed(1),
    diskRead: Math.floor(Math.random() * 200 + 300),
    diskWrite: Math.floor(Math.random() * 150 + 200)
  };

  console.log('Metrics updated:', metrics);
}

// Resource Management Functions
function startInstance(instanceId) {
  console.log('Starting instance:', instanceId);
  showNotification('Starting instance...', 'info');

  // Simulate API call
  setTimeout(() => {
    showNotification('Instance started successfully', 'success');
  }, 1500);
}

function stopInstance(instanceId) {
  console.log('Stopping instance:', instanceId);
  showNotification('Stopping instance...', 'info');

  // Simulate API call
  setTimeout(() => {
    showNotification('Instance stopped successfully', 'success');
  }, 1500);
}

function deleteResource(resourceType, resourceId) {
  if (confirm(`Are you sure you want to delete this ${resourceType}?`)) {
    console.log(`Deleting ${resourceType}:`, resourceId);
    showNotification(`Deleting ${resourceType}...`, 'info');

    // Simulate API call
    setTimeout(() => {
      showNotification(`${resourceType} deleted successfully`, 'success');
    }, 1500);
  }
}

// Add button click handlers for table actions
document.addEventListener('click', function(e) {
  if (e.target.closest('.btn-icon')) {
    const button = e.target.closest('.btn-icon');
    const title = button.getAttribute('title');

    if (title) {
      console.log('Action clicked:', title);
      showNotification(`${title} action triggered`, 'info');
    }
  }
});

// Mobile menu toggle
function toggleMobileMenu() {
  const sidebar = document.querySelector('.sidebar');
  sidebar.classList.toggle('open');
}

// Add mobile menu button if needed
if (window.innerWidth <= 768) {
  const navLeft = document.querySelector('.nav-left');
  const menuButton = document.createElement('button');
  menuButton.className = 'mobile-menu-btn';
  menuButton.innerHTML = '<i class="fas fa-bars"></i>';
  menuButton.style.cssText = 'background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; margin-right: 1rem;';
  menuButton.addEventListener('click', toggleMobileMenu);
  navLeft.insertBefore(menuButton, navLeft.firstChild);
}

// Handle window resize
window.addEventListener('resize', function() {
  if (window.innerWidth > 768) {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.remove('open');
  }
});

// CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

console.log('Private Cloud Console initialized successfully');
