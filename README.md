# Word Count Analyser — DevOps-ready sample

This repository contains a small Node.js + static-frontend Word Count Analyser and DevOps artifacts:
- single-container Node.js app serving a static frontend at `/`
- Dockerfile, docker-compose.yml
- GitHub Actions CI workflow
- Example Jenkinsfile
- Kubernetes manifests (k8s/)

## Quick local run (developer)
1. Clone repo:
   ```bash
   git clone <your-repo-url>
   cd word-count-analyser
   ```
2. Install & run:
   ```bash
   npm install
   npm start
   # open http://localhost:3000
   ```

## Run with Docker (local)
```bash
docker build -t wordcount-analyser:local .
docker run -p 3000:3000 wordcount-analyser:local
# or using docker-compose
docker-compose up --build
```

## Push to Git (example)
```bash
git init
git add .
git commit -m "Initial commit - word count analyser"
git branch -M main
git remote add origin git@github.com:<your-username>/<repo>.git
git push -u origin main
```

## CI/CD (example)
- GitHub Actions workflow is available at `.github/workflows/ci.yml` — it builds and pushes a container image to GitHub Container Registry (GHCR).
- For Docker Hub, modify the workflow to log in with `docker/login-action` and push to `docker.io/<user>/wordcount:latest`.
- Jenkins: use `Jenkinsfile` in the repo. Create Jenkins credentials for Docker Hub and configure a pipeline job that checks out this repo.

## Kubernetes (EKS/GKE/AKS)
1. Build & push your image to a registry (Docker Hub / ECR / GHCR).
2. Update `k8s/deployment.yaml` to use your image name (replace `YOUR_REGISTRY/wordcount:latest`).
3. Apply:
   ```bash
   kubectl apply -f k8s/deployment.yaml
   kubectl apply -f k8s/service.yaml
   kubectl get svc wordcount-service
   ```

## AWS ECS (Fargate) — high-level
1. Create ECR repo and push image (`aws ecr create-repository` / `docker push`).
2. Create a task definition referencing the image.
3. Create a Fargate service using that task definition, attach to an ALB or use public IP.

## Notes / Next steps
- Add tests and linting to CI.
- Use Terraform to provision infra (EKS/ECS/ALB).
- Use Secrets Manager / Kubernetes secrets for credentials.
- Add monitoring (Prometheus, Grafana), log aggregation (ELK/CloudWatch).