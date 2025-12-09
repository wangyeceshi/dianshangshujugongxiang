// 实时数据更新
let onlineUsers = 2847392;
let trafficRate = 458.7;

// 更新实时数据
function updateRealTimeData() {
    // 模拟在线用户数变化
    onlineUsers += Math.floor(Math.random() * 1000) - 500;
    document.getElementById('onlineUsers').textContent = onlineUsers.toLocaleString();
    
    // 模拟流量变化
    trafficRate += (Math.random() * 10) - 5;
    trafficRate = Math.max(400, Math.min(500, trafficRate));
    document.getElementById('trafficRate').textContent = trafficRate.toFixed(1);
}

setInterval(updateRealTimeData, 3000);

// 商品数据
const products = [
    { id: 'JD001234', name: 'iPhone 15 Pro Max 256GB', platform: 'jd', shares: 45892, price: '¥8,999', stock: 'high' },
    { id: 'TB005678', name: '华为Mate 60 Pro 512GB', platform: 'tb', shares: 38456, price: '¥6,999', stock: 'medium' },
    { id: 'PDD009012', name: '小米14 Ultra 16GB+1TB', platform: 'pdd', shares: 32145, price: '¥5,999', stock: 'high' },
    { id: 'JD003456', name: 'MacBook Pro 14英寸 M3', platform: 'jd', shares: 28934, price: '¥14,999', stock: 'low' },
    { id: 'TB007890', name: 'iPad Air 11英寸 256GB', platform: 'tb', shares: 25678, price: '¥4,799', stock: 'high' },
    { id: 'PDD001122', name: 'AirPods Pro 2代', platform: 'pdd', shares: 22456, price: '¥1,899', stock: 'medium' },
    { id: 'JD004567', name: '戴森V15吸尘器', platform: 'jd', shares: 19823, price: '¥4,990', stock: 'high' },
    { id: 'TB008901', name: '海蓝之谜精华面霜', platform: 'tb', shares: 18234, price: '¥2,350', stock: 'low' },
];

// 渲染商品表格
function renderProductTable() {
    const tbody = document.getElementById('productTableBody');
    tbody.innerHTML = products.map(product => {
        const platformClass = `platform-${product.platform}`;
        const platformName = product.platform === 'jd' ? '京东' : product.platform === 'tb' ? '淘宝' : '拼多多';
        const stockClass = product.stock;
        const stockText = product.stock === 'high' ? '充足' : product.stock === 'medium' ? '适中' : '紧张';
        
        return `
            <tr>
                <td><strong>${product.id}</strong></td>
                <td>${product.name}</td>
                <td><span class="platform-badge ${platformClass}">${platformName}</span></td>
                <td>${product.shares.toLocaleString()}</td>
                <td><strong>${product.price}</strong></td>
                <td>
                    <div class="stock-status">
                        <span class="stock-indicator ${stockClass}"></span>
                        <span>${stockText}</span>
                    </div>
                </td>
                <td>
                    <button class="btn-action btn-view">查看详情</button>
                </td>
            </tr>
        `;
    }).join('');
}

renderProductTable();

// 实时流量图表
const trafficCtx = document.getElementById('trafficChart');
if (trafficCtx) {
    const trafficChart = new Chart(trafficCtx, {
        type: 'line',
        data: {
            labels: ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
            datasets: [
                {
                    label: '京东',
                    data: [320, 280, 250, 290, 420, 580, 650, 720, 680, 750, 820, 780],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 3,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                },
                {
                    label: '淘宝',
                    data: [280, 260, 240, 310, 450, 620, 700, 780, 720, 800, 880, 850],
                    borderColor: '#f093fb',
                    backgroundColor: 'rgba(240, 147, 251, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 3,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                },
                {
                    label: '拼多多',
                    data: [200, 180, 170, 220, 350, 480, 550, 600, 570, 620, 680, 650],
                    borderColor: '#4facfe',
                    backgroundColor: 'rgba(79, 172, 254, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 3,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + ' GB/s';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        callback: function(value) {
                            return value + ' GB/s';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });

    // 实时更新图表数据
    setInterval(() => {
        trafficChart.data.datasets.forEach(dataset => {
            dataset.data.shift();
            dataset.data.push(Math.floor(Math.random() * 200) + 600);
        });
        trafficChart.update('none');
    }, 5000);
}

// 平台分布饼图
const platformCtx = document.getElementById('platformChart');
if (platformCtx) {
    const platformChart = new Chart(platformCtx, {
        type: 'doughnut',
        data: {
            labels: ['京东', '淘宝', '拼多多', '其他'],
            datasets: [{
                data: [35, 40, 20, 5],
                backgroundColor: [
                    '#667eea',
                    '#f093fb',
                    '#4facfe',
                    '#43e97b'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 13
                        },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            },
            cutout: '70%'
        }
    });
}

// 流量滑块交互
document.querySelectorAll('.traffic-slider').forEach(slider => {
    slider.addEventListener('input', function() {
        const loadValue = this.closest('.platform-control').querySelector('.load-value');
        loadValue.textContent = this.value + '%';
        
        // 根据负载值改变颜色
        if (this.value > 85) {
            loadValue.style.color = '#ef4444';
        } else if (this.value > 70) {
            loadValue.style.color = '#f59e0b';
        } else {
            loadValue.style.color = '#667eea';
        }
    });
});

// 浮动按钮交互
const mainFab = document.getElementById('mainFab');
const fabOptions = document.getElementById('fabOptions');

mainFab.addEventListener('click', () => {
    fabOptions.style.opacity = fabOptions.style.opacity === '1' ? '0' : '1';
    fabOptions.style.pointerEvents = fabOptions.style.pointerEvents === 'all' ? 'none' : 'all';
});

// 导航菜单交互
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.nav-menu a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// 侧边栏菜单交互
document.querySelectorAll('.sidebar-menu li').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.sidebar-menu li').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

// 通知按钮动画
document.querySelector('.notification-btn').addEventListener('click', function() {
    this.style.animation = 'none';
    setTimeout(() => {
        this.style.animation = '';
    }, 10);
});

// 模拟实时告警
const alertTypes = ['warning', 'info', 'success'];
const alertMessages = [
    { type: 'warning', title: '流量峰值预警', message: '淘宝平台流量即将达到阈值' },
    { type: 'info', title: '数据同步完成', message: '京东商品数据已完成同步' },
    { type: 'success', title: '系统优化完成', message: '流量分配策略已优化' },
    { type: 'warning', title: '库存预警', message: '热门商品库存不足' },
    { type: 'info', title: '新平台接入', message: '唯品会已成功接入平台' }
];

// 页面加载完成提示
window.addEventListener('load', () => {
    console.log('电商信息共享平台已加载完成');
    console.log('实时监控系统运行中...');
});

// 响应式菜单
const createMobileMenu = () => {
    if (window.innerWidth <= 768) {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu && !document.querySelector('.mobile-menu-btn')) {
            const menuBtn = document.createElement('button');
            menuBtn.className = 'mobile-menu-btn';
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            document.querySelector('.nav-container').insertBefore(menuBtn, navMenu);
            
            menuBtn.addEventListener('click', () => {
                navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            });
        }
    }
};

window.addEventListener('resize', createMobileMenu);
createMobileMenu();
