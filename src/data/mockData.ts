export const mockData = {
  revenue: {
    current: 235,
    growth: 14,
    categories: [
      { name: 'Sales', value: 35, color: '#8B5CF6' },
      { name: 'Marketing', value: 25, color: '#EC4899' },
      { name: 'Product', value: 20, color: '#F59E0B' },
      { name: 'Services', value: 20, color: '#10B981' },
    ]
  },
  expenses: {
    current: 2342,
    categories: [
      { name: 'Marketing', value: 30, color: '#F59E0B' },
      { name: 'Development', value: 25, color: '#8B5CF6' },
      { name: 'Operations', value: 20, color: '#10B981' },
      { name: 'Sales', value: 15, color: '#EC4899' },
      { name: 'Other', value: 10, color: '#3B82F6' },
    ]
  },
  profit: {
    current: 7823,
    growth: 18,
    chartData: [
      { month: 'Jan', value: 6500 },
      { month: 'Feb', value: 7200 },
      { month: 'Mar', value: 6800 },
      { month: 'Apr', value: 7500 },
      { month: 'May', value: 7000 },
      { month: 'Jun', value: 7800 },
      { month: 'Jul', value: 7823 },
    ]
  },
  marketing: {
    leads: 431,
    signups: 390,
    conversion: 86,
    chartData: [
      { period: 'Mon', value: 25 },
      { period: 'Tue', value: 35 },
      { period: 'Wed', value: 45 },
      { period: 'Thu', value: 60 },
      { period: 'Fri', value: 75 },
      { period: 'Sat', value: 65 },
      { period: 'Sun', value: 50 },
    ]
  },
  reports: [
    { name: 'Digital ad spending in the U.S', value: 4, max: 6, color: '#EF4444' },
    { name: 'Ad spending per capita', value: 3.5, max: 6, color: '#F59E0B' },
    { name: 'Leading media company', value: 5, max: 6, color: '#8B5CF6' },
    { name: 'Main drivers of change', value: 4.5, max: 6, color: '#3B82F6' },
    { name: 'Social media ad spending', value: 5.5, max: 6, color: '#10B981' },
  ],
  transactions: [
    {
      id: 1,
      user: 'Olivia Rhye',
      type: 'Credit card deposit',
      amount: 250.00,
      status: 'completed',
      date: '20 Jan 2024, 08:35 AM'
    },
    {
      id: 2,
      user: 'Phoenix Baker',
      type: 'Bank transfer withdrawal',
      amount: 540.00,
      status: 'processing',
      date: '20 Jan 2024, 07:42 AM'
    },
    {
      id: 3,
      user: 'Lana Steiner',
      type: 'Credit card payment',
      amount: 180.00,
      status: 'completed',
      date: '19 Jan 2024, 06:22 PM'
    },
    {
      id: 4,
      user: 'Demi Wilkinson',
      type: 'Bank transfer deposit',
      amount: 890.00,
      status: 'completed',
      date: '19 Jan 2024, 04:15 PM'
    },
  ],
  analytics: {
    userMetrics: {
      totalUsers: 12453,
      activeUsers: 8234,
      newUsers: 1543,
      returningUsers: 6691,
      userGrowth: 12.5,
      engagementRate: 68.2
    },
    trafficSources: [
      { name: 'Organic Search', value: 42, color: '#8B5CF6' },
      { name: 'Direct', value: 28, color: '#3B82F6' },
      { name: 'Social Media', value: 18, color: '#EC4899' },
      { name: 'Referral', value: 8, color: '#10B981' },
      { name: 'Email', value: 4, color: '#F59E0B' },
    ],
    pageViews: [
      { month: 'Jan', value: 45000 },
      { month: 'Feb', value: 52000 },
      { month: 'Mar', value: 48000 },
      { month: 'Apr', value: 61000 },
      { month: 'May', value: 55000 },
      { month: 'Jun', value: 68000 },
      { month: 'Jul', value: 72000 },
    ],
    sessionDuration: [
      { period: 'Mon', value: 145 },
      { period: 'Tue', value: 165 },
      { period: 'Wed', value: 152 },
      { period: 'Thu', value: 178 },
      { period: 'Fri', value: 188 },
      { period: 'Sat', value: 142 },
      { period: 'Sun', value: 138 },
    ],
    deviceBreakdown: [
      { name: 'Desktop', value: 52, color: '#3B82F6' },
      { name: 'Mobile', value: 38, color: '#10B981' },
      { name: 'Tablet', value: 10, color: '#F59E0B' },
    ],
    topPages: [
      { page: '/dashboard', views: 15234, bounce: 32 },
      { page: '/products', views: 12543, bounce: 28 },
      { page: '/analytics', views: 9876, bounce: 35 },
      { page: '/settings', views: 7654, bounce: 42 },
      { page: '/help', views: 5432, bounce: 38 },
    ],
    conversionFunnel: [
      { name: 'Visitors', value: 100, count: 12453, color: '#8B5CF6' },
      { name: 'Sign-ups', value: 35, count: 4358, color: '#3B82F6' },
      { name: 'Active Users', value: 66, count: 8234, color: '#10B981' },
      { name: 'Conversions', value: 28, count: 3487, color: '#F59E0B' },
    ],
    performanceMetrics: [
      { name: 'Average Load Time', value: 2.3, max: 5, color: '#10B981', unit: 's' },
      { name: 'Server Response', value: 0.8, max: 2, color: '#3B82F6', unit: 's' },
      { name: 'Time to Interactive', value: 3.5, max: 6, color: '#F59E0B', unit: 's' },
      { name: 'First Paint', value: 1.2, max: 3, color: '#8B5CF6', unit: 's' },
    ]
  },
  customers: {
    stats: {
      total: 2847,
      active: 2134,
      new: 234,
      growth: 8.5
    },
    segments: [
      { name: 'Premium', value: 35, color: '#8B5CF6', count: 996 },
      { name: 'Standard', value: 45, color: '#3B82F6', count: 1281 },
      { name: 'Basic', value: 20, color: '#10B981', count: 570 },
    ],
    customerList: [
      {
        id: 1,
        name: 'Olivia Rhye',
        email: 'olivia@example.com',
        avatar: 'OR',
        status: 'active',
        plan: 'Premium',
        spending: 4580,
        orders: 24,
        joined: '15 Jan 2024',
        lastActive: '2 hours ago'
      },
      {
        id: 2,
        name: 'Phoenix Baker',
        email: 'phoenix@example.com',
        avatar: 'PB',
        status: 'active',
        plan: 'Standard',
        spending: 2340,
        orders: 16,
        joined: '08 Jan 2024',
        lastActive: '5 hours ago'
      },
      {
        id: 3,
        name: 'Lana Steiner',
        email: 'lana@example.com',
        avatar: 'LS',
        status: 'active',
        plan: 'Premium',
        spending: 5120,
        orders: 32,
        joined: '22 Dec 2023',
        lastActive: '1 day ago'
      },
      {
        id: 4,
        name: 'Demi Wilkinson',
        email: 'demi@example.com',
        avatar: 'DW',
        status: 'inactive',
        plan: 'Basic',
        spending: 890,
        orders: 8,
        joined: '10 Dec 2023',
        lastActive: '2 weeks ago'
      },
      {
        id: 5,
        name: 'Candice Wu',
        email: 'candice@example.com',
        avatar: 'CW',
        status: 'active',
        plan: 'Standard',
        spending: 3250,
        orders: 19,
        joined: '05 Feb 2024',
        lastActive: '3 hours ago'
      },
      {
        id: 6,
        name: 'Natali Craig',
        email: 'natali@example.com',
        avatar: 'NC',
        status: 'active',
        plan: 'Premium',
        spending: 6780,
        orders: 41,
        joined: '18 Nov 2023',
        lastActive: '1 hour ago'
      },
      {
        id: 7,
        name: 'Drew Cano',
        email: 'drew@example.com',
        avatar: 'DC',
        status: 'active',
        plan: 'Basic',
        spending: 1240,
        orders: 12,
        joined: '12 Feb 2024',
        lastActive: '6 hours ago'
      },
      {
        id: 8,
        name: 'Orlando Diggs',
        email: 'orlando@example.com',
        avatar: 'OD',
        status: 'inactive',
        plan: 'Standard',
        spending: 1890,
        orders: 14,
        joined: '28 Jan 2024',
        lastActive: '1 week ago'
      }
    ],
    growth: [
      { month: 'Jan', value: 2340 },
      { month: 'Feb', value: 2456 },
      { month: 'Mar', value: 2512 },
      { month: 'Apr', value: 2634 },
      { month: 'May', value: 2701 },
      { month: 'Jun', value: 2789 },
      { month: 'Jul', value: 2847 },
    ],
    retention: [
      { period: 'Week 1', value: 95 },
      { period: 'Week 2', value: 87 },
      { period: 'Week 3', value: 82 },
      { period: 'Week 4', value: 78 },
      { period: 'Week 5', value: 75 },
      { period: 'Week 6', value: 73 },
    ]
  },
  transactionsData: {
    stats: {
      total: 15647,
      volume: 1247560,
      successful: 14892,
      pending: 523,
      failed: 232,
      successRate: 95.2
    },
    volumeTrend: [
      { month: 'Jan', value: 890000 },
      { month: 'Feb', value: 945000 },
      { month: 'Mar', value: 1020000 },
      { month: 'Apr', value: 1105000 },
      { month: 'May', value: 1180000 },
      { month: 'Jun', value: 1215000 },
      { month: 'Jul', value: 1247560 },
    ],
    byMethod: [
      { name: 'Credit Card', value: 52, color: '#8B5CF6', count: 8136 },
      { name: 'Bank Transfer', value: 28, color: '#3B82F6', count: 4381 },
      { name: 'PayPal', value: 12, color: '#EC4899', count: 1878 },
      { name: 'Crypto', value: 8, color: '#10B981', count: 1252 },
    ],
    byStatus: [
      { name: 'Successful', value: 95.2, color: '#10B981' },
      { name: 'Pending', value: 3.3, color: '#F59E0B' },
      { name: 'Failed', value: 1.5, color: '#EF4444' },
    ],
    recentTransactions: [
      {
        id: 'TRX-001234',
        user: 'Olivia Rhye',
        email: 'olivia@example.com',
        type: 'Credit card deposit',
        method: 'Credit Card',
        amount: 250.00,
        fee: 7.50,
        status: 'completed',
        date: '20 Jan 2024',
        time: '08:35 AM'
      },
      {
        id: 'TRX-001235',
        user: 'Phoenix Baker',
        email: 'phoenix@example.com',
        type: 'Bank transfer withdrawal',
        method: 'Bank Transfer',
        amount: 540.00,
        fee: 5.00,
        status: 'processing',
        date: '20 Jan 2024',
        time: '07:42 AM'
      },
      {
        id: 'TRX-001236',
        user: 'Lana Steiner',
        email: 'lana@example.com',
        type: 'Credit card payment',
        method: 'Credit Card',
        amount: 180.00,
        fee: 5.40,
        status: 'completed',
        date: '19 Jan 2024',
        time: '06:22 PM'
      },
      {
        id: 'TRX-001237',
        user: 'Demi Wilkinson',
        email: 'demi@example.com',
        type: 'Bank transfer deposit',
        method: 'Bank Transfer',
        amount: 890.00,
        fee: 8.90,
        status: 'completed',
        date: '19 Jan 2024',
        time: '04:15 PM'
      },
      {
        id: 'TRX-001238',
        user: 'Candice Wu',
        email: 'candice@example.com',
        type: 'PayPal payment',
        method: 'PayPal',
        amount: 320.00,
        fee: 9.60,
        status: 'completed',
        date: '19 Jan 2024',
        time: '03:45 PM'
      },
      {
        id: 'TRX-001239',
        user: 'Natali Craig',
        email: 'natali@example.com',
        type: 'Crypto transfer',
        method: 'Crypto',
        amount: 1200.00,
        fee: 24.00,
        status: 'processing',
        date: '19 Jan 2024',
        time: '02:30 PM'
      },
      {
        id: 'TRX-001240',
        user: 'Drew Cano',
        email: 'drew@example.com',
        type: 'Credit card payment',
        method: 'Credit Card',
        amount: 95.00,
        fee: 2.85,
        status: 'failed',
        date: '19 Jan 2024',
        time: '01:15 PM'
      },
      {
        id: 'TRX-001241',
        user: 'Orlando Diggs',
        email: 'orlando@example.com',
        type: 'Bank transfer payment',
        method: 'Bank Transfer',
        amount: 450.00,
        fee: 4.50,
        status: 'completed',
        date: '19 Jan 2024',
        time: '11:50 AM'
      }
    ]
  },
  reportsData: {
    salesMetrics: {
      revenue: 1247560,
      growth: 18.5,
      orders: 15647,
      avgOrder: 79.73
    },
    salesByCategory: [
      { name: 'Electronics', value: 35, color: '#8B5CF6', revenue: 436646 },
      { name: 'Clothing', value: 25, color: '#3B82F6', revenue: 311890 },
      { name: 'Home & Garden', value: 18, color: '#10B981', revenue: 224561 },
      { name: 'Sports', value: 12, color: '#F59E0B', revenue: 149707 },
      { name: 'Books', value: 10, color: '#EC4899', revenue: 124756 },
    ],
    monthlySales: [
      { month: 'Jan', value: 890000, orders: 11234 },
      { month: 'Feb', value: 945000, orders: 11890 },
      { month: 'Mar', value: 1020000, orders: 12567 },
      { month: 'Apr', value: 1105000, orders: 13245 },
      { month: 'May', value: 1180000, orders: 14123 },
      { month: 'Jun', value: 1215000, orders: 14789 },
      { month: 'Jul', value: 1247560, orders: 15647 },
    ],
    regionalSales: [
      { name: 'North America', value: 45, color: '#8B5CF6' },
      { name: 'Europe', value: 30, color: '#3B82F6' },
      { name: 'Asia', value: 18, color: '#10B981' },
      { name: 'Others', value: 7, color: '#F59E0B' },
    ],
    topProducts: [
      { product: 'Wireless Headphones', sales: 2453, revenue: 122650, growth: 15 },
      { product: 'Smart Watch', sales: 1876, revenue: 281400, growth: 22 },
      { product: 'Laptop Stand', sales: 1654, revenue: 82700, growth: -5 },
      { product: 'USB-C Cable', sales: 3421, revenue: 34210, growth: 8 },
      { product: 'Phone Case', sales: 2987, revenue: 59740, growth: 12 },
    ],
    customerInsights: [
      { name: 'Customer Satisfaction', value: 4.5, max: 5, color: '#10B981', unit: '/5' },
      { name: 'Net Promoter Score', value: 72, max: 100, color: '#8B5CF6', unit: '' },
      { name: 'Repeat Purchase Rate', value: 68, max: 100, color: '#3B82F6', unit: '%' },
      { name: 'Avg Cart Value', value: 85, max: 150, color: '#F59E0B', unit: '$' },
    ]
  }
};
