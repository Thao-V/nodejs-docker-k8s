# Run without docker
1. npm i
2. npm run dev
# Run with docker
1. Build image: docker build -t my-node-app:latest .
2. Run: docker run -p 6006:5005 my-node-app 
# Run with docker-compose: `docker compose up --build`
# Run with minikube
1. Run from scratch: ./run-k8s.sh
2. Update source code and deployment:
docker build -t my-node-app:latest .
kubectl rollout restart deployment my-node-app
3. Stop minikube: minikube stop
4. Cleanup: minikube delete
# Confirm connection in Minikube Docker: `docker info | grep "Name:"`
# Useful commands with `kubectl`
1. Check all nodes: kubectl get nodes
2. Check all control plane components: kubectl get pods -n kube-system
3. Check all services: kubectl get svc; kubectl describe svc <service_name>
4. Check component status: kubectl get cs
5. check overall cluster info: kubectl cluster-info
6. Checkou apps (pods): kubectl get pods
# Test: `curl -s http://<service-ip:port>`