# Private Cloud Console

A modern web-based management console for private cloud infrastructure, inspired by AWS, GCP, and Azure.

## Features

This comprehensive cloud management platform provides:

### Dashboard
- Real-time resource statistics and metrics
- Activity feed showing recent operations
- Resource health monitoring
- Quick actions for common tasks

### Compute Services
- Virtual machine instance management
- Container orchestration
- Kubernetes cluster management
- Instance start/stop/configure operations

### Storage Services
- Object storage (S3-compatible buckets)
- Block storage volumes
- File storage management
- Access control and permissions

### Networking
- Virtual Private Cloud (VPC) configuration
- Load balancer setup
- DNS management
- Network security groups

### Database Services
- SQL database management (PostgreSQL, MySQL)
- NoSQL database support
- Database backups and snapshots
- Performance monitoring

### Monitoring & Observability
- Real-time metrics and charts
- Centralized logging
- Alert configuration
- Performance dashboards

### Security & IAM
- Identity and Access Management
- User and role management
- SSH key management
- Security policies

## Installation

```bash
npm install
```

## Running the Application

```bash
node app.js
```

Open [http://localhost:3000/](http://localhost:3000/) in your web browser to
access the Private Cloud Console.

## API Endpoints

The application provides REST API endpoints for programmatic access:

- `GET /api/health` - Health check
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/instances` - List compute instances
- `POST /api/instances` - Create new instance
- `GET /api/storage` - List storage buckets
- `POST /api/storage` - Create new bucket
- `GET /api/vpc` - List VPC networks
- `GET /api/databases` - List databases
- `GET /api/metrics` - Get current metrics
- `GET /api/iam/users` - List IAM users

## Technology Stack

- **Backend**: Node.js with Express
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Icons**: Font Awesome 6
- **Design**: Modern, responsive UI with gradient accents

## Legacy Application

The original cat picture demo is still available at `/old`.

## Build and run Nodejs app on Kubernetes using a cloud native Tekton Pipeline

Follow the instructions in the [tekton/](tekton/README.md) directory.

### OpenShift

If you are using an OpenShift environment, then follow the instructions in the [openshift/tekton/](openshift/tekton/README.md) directory.
