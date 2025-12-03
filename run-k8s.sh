#!/bin/bash
# Start Minikube
minikube start --driver=docker

# Use Minikube's Docker
eval $(minikube docker-env)

# Build image locally
docker build -t nodejs-app:v1 .

# Deploy to K8s
kubectl apply -f deployment.yml
kubectl apply -f service.yml

# Wait for pods to be ready
echo "Waiting for pods to be ready..."
kubectl wait --for=condition=ready pod -l app=my-nodejs-app --timeout=60s

# Open app and dashboard
minikube service nodejs-app-service
# minikube dashboard
