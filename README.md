DeployMate

Effortless Deployment for Your GitHub Projects

DeployMate is a professional web application that allows developers to seamlessly connect their GitHub accounts, select repositories, and deploy them with minimal setup. Designed for modern CI/CD workflows, it integrates GraphQL, PostgreSQL, Prisma, Docker, and cloud deployment solutions like AWS ECS/ECR, providing a smooth developer and deployment experience.

Table of Contents

Features

Tech Stack

Architecture

Installation

Configuration

Usage

Deployment

Contributing

License

Features

GitHub OAuth authentication for secure account connection.

Fetch and display repositories with full metadata (name, description, stars, branches, etc.).

GraphQL API for flexible querying of repository and deployment data.

PostgreSQL database managed with Prisma ORM.

Dockerized development environment for consistency across machines.

CI/CD support with AWS ECR and ECS for containerized deployment.

Multi-branch deployment support (main, develop, staging, or custom).

Fully responsive design for desktop and mobile.

Tech Stack

Frontend: Next.js, React, Tailwind CSS

Backend: Node.js, Apollo Server (GraphQL)

Database: PostgreSQL (via Supabase), Prisma ORM

Authentication: NextAuth.js with GitHub provider

Containerization: Docker, Docker Compose

Cloud Deployment: AWS ECR (Elastic Container Registry), AWS ECS (Elastic Container Service)

CI/CD (optional): GitHub Actions or similar for automated build and deploy

Architecture

DeployMate follows a modern full-stack architecture:

Frontend (Next.js + React) handles UI, authentication, and API requests.

GraphQL API (Apollo Server) exposes endpoints for fetching repositories and managing deployment data.

PostgreSQL Database (Supabase) stores user data, repository metadata, and deployment logs.

Prisma ORM provides type-safe database access and migrations.

Docker ensures consistent local development and testing.

AWS ECS/ECR hosts containerized deployments for production.

Installation

Prerequisites:

Node.js v18+

Docker & Docker Compose

Git

Steps:

# Clone the repository
git clone https://github.com/yourusername/deploymate.git

# Navigate to project folder
cd deploymate

# Install dependencies
npm install

# Copy environment variables template
cp .env.example .env
# Fill in your GitHub credentials, Supabase database URL, and other secrets

# Run locally with Docker
docker-compose up --build

Configuration

Set up the .env file with the following variables:

# GitHub OAuth
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret
GITHUB_TOKEN=personal_access_token

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret

# PostgreSQL (Supabase)
DATABASE_URL=postgresql://user:password@host:port/dbname

# Optional AWS Deployment Configs
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=your_region
AWS_ECR_REPO=your_ecr_repo

Usage

Start the application locally (npm run dev or docker-compose up).

Open the app in your browser (http://localhost:3000).

Authenticate using your GitHub account.

Browse your repositories in a responsive modal interface.

Select the repository and branch to deploy.

Monitor deployment status in real-time.

Example GraphQL Query:

query GetRepositories($first: Int!) {
  repositories(first: $first) {
    id
    name
    description
    language
    stars
    lastUpdated
    private
    defaultBranch
    url
  }
}

# Deployment
Docker (Local Development)
docker-compose up --build

AWS ECS/ECR (Production)

Build Docker image:

docker build -t deploymate:latest .


# Push to ECR:

aws ecr get-login-password --region your_region | docker login --username AWS --password-stdin your_account_id.dkr.ecr.your_region.amazonaws.com
docker tag deploymate:latest your_account_id.dkr.ecr.your_region.amazonaws.com/deploymate:latest
docker push your_account_id.dkr.ecr.your_region.amazonaws.com/deploymate:latest


# Deploy with ECS using Fargate or your preferred setup.

Contributing

I welcome contributions!

Fork the repository.

Create a new branch (git checkout -b feature/your-feature).

Make your changes and write tests.

Submit a pull request for review.

License

MIT License © Adebowale Victor