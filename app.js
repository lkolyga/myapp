const express = require('express')
const path = require('path')
const app = express()
const port = process.env.PORT || 3000

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')))

// Main route - serve the cloud console
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// Legacy route for backward compatibility
app.get('/old', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

// API Routes
// Instances API
app.get('/api/instances', (req, res) => {
  res.json({
    instances: [
      {
        id: 'i-001',
        name: 'web-server-01',
        type: 't3.medium',
        vcpu: 2,
        ram: 4,
        status: 'running',
        region: 'us-east-1',
        ip: '10.0.1.45',
        created: '2024-11-01'
      },
      {
        id: 'i-002',
        name: 'web-server-02',
        type: 't3.medium',
        vcpu: 2,
        ram: 4,
        status: 'running',
        region: 'us-east-1',
        ip: '10.0.1.46',
        created: '2024-11-01'
      },
      {
        id: 'i-003',
        name: 'db-server-01',
        type: 'm5.large',
        vcpu: 2,
        ram: 8,
        status: 'running',
        region: 'us-west-2',
        ip: '10.0.2.10',
        created: '2024-10-28'
      },
      {
        id: 'i-004',
        name: 'app-server-01',
        type: 't3.large',
        vcpu: 2,
        ram: 8,
        status: 'stopped',
        region: 'eu-west-1',
        ip: '10.0.3.20',
        created: '2024-10-25'
      }
    ]
  })
})

app.post('/api/instances', (req, res) => {
  const { name, type, region } = req.body
  res.json({
    success: true,
    message: 'Instance created successfully',
    instance: {
      id: 'i-' + Math.random().toString(36).substr(2, 9),
      name,
      type,
      region,
      status: 'pending',
      created: new Date().toISOString()
    }
  })
})

// Storage API
app.get('/api/storage', (req, res) => {
  res.json({
    buckets: [
      {
        id: 'b-001',
        name: 'production-backups',
        region: 'us-east-1',
        objects: 1247,
        size: '842 GB',
        created: '2024-09-15',
        access: 'private'
      },
      {
        id: 'b-002',
        name: 'static-assets',
        region: 'us-west-2',
        objects: 3842,
        size: '12.4 GB',
        created: '2024-08-20',
        access: 'public'
      },
      {
        id: 'b-003',
        name: 'logs-archive',
        region: 'eu-central-1',
        objects: 15234,
        size: '1.2 TB',
        created: '2024-07-10',
        access: 'private'
      }
    ]
  })
})

app.post('/api/storage', (req, res) => {
  const { name, region, access } = req.body
  res.json({
    success: true,
    message: 'Bucket created successfully',
    bucket: {
      id: 'b-' + Math.random().toString(36).substr(2, 9),
      name,
      region,
      access,
      objects: 0,
      size: '0 B',
      created: new Date().toISOString()
    }
  })
})

// VPC API
app.get('/api/vpc', (req, res) => {
  res.json({
    vpcs: [
      {
        id: 'vpc-001',
        name: 'production-vpc',
        cidr: '10.0.0.0/16',
        subnets: 4,
        region: 'us-east-1',
        status: 'active'
      },
      {
        id: 'vpc-002',
        name: 'development-vpc',
        cidr: '10.1.0.0/16',
        subnets: 2,
        region: 'us-west-2',
        status: 'active'
      },
      {
        id: 'vpc-003',
        name: 'testing-vpc',
        cidr: '10.2.0.0/16',
        subnets: 2,
        region: 'eu-west-1',
        status: 'active'
      }
    ]
  })
})

// Databases API
app.get('/api/databases', (req, res) => {
  res.json({
    databases: [
      {
        id: 'db-001',
        name: 'prod-db-01',
        engine: 'PostgreSQL',
        version: '14.5',
        size: 'db.m5.large',
        status: 'available',
        region: 'us-east-1'
      },
      {
        id: 'db-002',
        name: 'analytics-db',
        engine: 'MySQL',
        version: '8.0',
        size: 'db.r5.xlarge',
        status: 'available',
        region: 'us-west-2'
      }
    ]
  })
})

// Metrics API
app.get('/api/metrics', (req, res) => {
  res.json({
    cpu: Math.floor(Math.random() * 40) + 30,
    memory: Math.floor(Math.random() * 30) + 50,
    networkIn: (Math.random() * 2 + 1).toFixed(1),
    networkOut: (Math.random() * 2 + 0.5).toFixed(1),
    diskRead: Math.floor(Math.random() * 200 + 300),
    diskWrite: Math.floor(Math.random() * 150 + 200),
    timestamp: new Date().toISOString()
  })
})

// IAM API
app.get('/api/iam/users', (req, res) => {
  res.json({
    users: [
      {
        id: 'u-001',
        name: 'Admin User',
        email: 'admin@company.com',
        role: 'Administrator',
        status: 'active',
        lastLogin: '2024-11-10 14:23'
      },
      {
        id: 'u-002',
        name: 'John Doe',
        email: 'john.doe@company.com',
        role: 'Developer',
        status: 'active',
        lastLogin: '2024-11-10 09:15'
      },
      {
        id: 'u-003',
        name: 'Jane Smith',
        email: 'jane.smith@company.com',
        role: 'Developer',
        status: 'active',
        lastLogin: '2024-11-09 16:42'
      }
    ]
  })
})

// Dashboard stats API
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    instances: {
      total: 12,
      running: 10,
      stopped: 2,
      change: '+2'
    },
    storage: {
      total: '2.4 TB',
      change: '+150 GB'
    },
    vpcs: {
      total: 5,
      change: '0'
    },
    cost: {
      monthly: 842,
      change: '+45'
    }
  })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      compute: 'operational',
      storage: 'operational',
      networking: 'operational',
      database: 'operational'
    }
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Start server
app.listen(port, () => {
  console.log(`\n🚀 Private Cloud Console started successfully!`)
  console.log(`📍 Server running at: http://localhost:${port}`)
  console.log(`🌐 Open your browser and navigate to the URL above`)
  console.log(`\n✨ Available endpoints:`)
  console.log(`   - GET  /                          (Cloud Console UI)`)
  console.log(`   - GET  /api/instances             (List instances)`)
  console.log(`   - POST /api/instances             (Create instance)`)
  console.log(`   - GET  /api/storage               (List buckets)`)
  console.log(`   - GET  /api/vpc                   (List VPCs)`)
  console.log(`   - GET  /api/databases             (List databases)`)
  console.log(`   - GET  /api/metrics               (Get metrics)`)
  console.log(`   - GET  /api/iam/users             (List users)`)
  console.log(`   - GET  /api/dashboard/stats       (Dashboard stats)`)
  console.log(`   - GET  /api/health                (Health check)`)
  console.log(`\n`)
})
