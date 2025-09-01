
    // Sidebar functionality
    const sidebar = document.querySelector('.sidebar');
    const blurBackground = document.querySelector('.blur-background');
    const sidebarIcon = document.querySelector('.sidebar-icon');
    const mainContent = document.querySelector('.main-content');
    
    sidebarIcon.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      blurBackground.classList.toggle('active');
    });
    
    blurBackground.addEventListener('click', () => {
      sidebar.classList.remove('active');
      blurBackground.classList.remove('active');
    });
    
    // Revenue counter animation
    let revenueValue = 18526;
    const revenueElement = document.getElementById("revenue");
    
    if (revenueElement) {
      setInterval(() => {
        revenueValue += Math.floor(Math.random() * 50); // Random increment
        revenueElement.innerHTML = `₹${revenueValue.toLocaleString()}`;
      }, 3000);
    }
    
    // Initialize charts when DOM is loaded
    document.addEventListener("DOMContentLoaded", () => {
      // Sales Chart (Line)
      const salesChart = document.getElementById('salesChart');
      new Chart(salesChart, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          datasets: [{
            label: 'Sales',
            data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 26000, 31000, 38500, 35000, 40000],
            borderColor: '#3498db',
            tension: 0.3,
            backgroundColor: 'rgba(52, 152, 219, 0.1)',
            fill: true
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: 'rgba(0, 0, 0, 0.05)'
              }
            },
            x: {
              grid: {
                display: false
              }
            }
          }
        }
      });
      
      // Revenue Chart (Doughnut)
      const revenueChart = document.getElementById('revenueChart');
      new Chart(revenueChart, {
        type: 'doughnut',
        data: {
          labels: ['Electronics', 'Clothing', 'Food', 'Books', 'Other'],
          datasets: [{
            data: [35, 25, 20, 15, 5],
            backgroundColor: [
              '#3498db',
              '#2ecc71',
              '#e74c3c',
              '#f39c12',
              '#9b59b6'
            ],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          cutout: '70%',
          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }
      });
      
      // Customers Chart (Bar)
      const customersChart = document.getElementById('customersChart');
      new Chart(customersChart, {
        type: 'bar',
        data: {
          labels: ['New', 'Returning', 'Inactive'],
          datasets: [{
            data: [650, 420, 214],
            backgroundColor: [
              '#2ecc71',
              '#3498db',
              '#e74c3c'
            ],
            borderRadius: 5
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: 'rgba(0, 0, 0, 0.05)'
              }
            },
            x: {
              grid: {
                display: false
              }
            }
          }
        }
      });
      
      // Orders Chart (Pie)
      const ordersChart = document.getElementById('ordersChart');
      new Chart(ordersChart, {
        type: 'pie',
        data: {
          labels: ['Completed', 'Processing', 'Pending', 'Cancelled'],
          datasets: [{
            data: [65, 20, 10, 5],
            backgroundColor: [
              '#2ecc71',
              '#3498db',
              '#f39c12',
              '#e74c3c'
            ],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }
      });
      
      // Traffic Chart (Polar Area)
      const trafficChart = document.getElementById('trafficChart');
      new Chart(trafficChart, {
        type: 'polarArea',
        data: {
          labels: ['Direct', 'Social', 'Referral', 'Organic', 'Email'],
          datasets: [{
            data: [35, 25, 20, 15, 5],
            backgroundColor: [
              '#3498db',
              '#2ecc71',
              '#9b59b6',
              '#e74c3c',
              '#f39c12'
            ],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }
      });
    });