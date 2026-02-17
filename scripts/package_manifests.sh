#!/usr/bin/env bash
set -euo pipefail

# Empaqueta los manifiestos Kubernetes en dist/k8s-manifests.tar.gz
mkdir -p dist
tar -czf dist/k8s-manifests.tar.gz -C . k8s

echo "Created dist/k8s-manifests.tar.gz"
echo "Copy to your VM with: scp dist/k8s-manifests.tar.gz user@VM_IP:/path/"
