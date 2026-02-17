# API Simpsons — React (JavaScript)

Proyecto minimal en React + Vite que consume la API de The Simpsons: https://thesimpsonsapi.com/api

Instalación y uso:

1. Instalar dependencias

```bash
npm install
```

2. Ejecutar en desarrollo

```bash
npm run dev
```

3. Abrir en el navegador la URL que muestre Vite (normalmente http://localhost:5173)

Notas:
- Código principal en `src/App.jsx`.
- Componente de tarjeta en `src/components/CharacterCard.jsx`.
- Estilos en `src/styles.css`.

Despliegue con Docker y Kubernetes
---------------------------------

1) Construir y publicar la imagen (reemplaza `MY_REGISTRY` y `myuser` por tu repositorio):

```bash
# desde la raíz del proyecto
docker build -t MY_REGISTRY/myuser/apisimpsons:latest .
docker push MY_REGISTRY/myuser/apisimpsons:latest
```

2) Actualizar manifiesto k8s con la imagen publicada:

- Edita `k8s/deployment.yaml` y sustituye `REPLACE_WITH_YOUR_REGISTRY/apisimpsons:latest` por `MY_REGISTRY/myuser/apisimpsons:latest`.

3) Aplicar recursos en tu cluster (asegúrate que `kubectl` apunta al cluster correcto):

```bash
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/deployment.yaml
kubectl rollout status deployment/apisimpsons
```

4) Exponer externamente la app

- Si usas un `Ingress` o `LoadBalancer`, crea el recurso correspondiente o cambia `Service.type` a `LoadBalancer`.

Notas:
- Si tu registry es privado, crea un `Secret` y añade `imagePullSecrets` en `k8s/deployment.yaml`.
- Si quieres que yo automatice la build/push y actualice automáticamente el manifiesto con tu nombre de imagen, dímelo y pega la URL del registro (o credenciales si quieres que lo haga por ti).

Empaquetar manifiestos para mover a la máquina
---------------------------------------------

Si quieres copiar rápidamente los manifiestos al servidor/VM, ejecuta en la raíz del proyecto:

```bash
# crea dist/k8s-manifests.tar.gz
./scripts/package_manifests.sh

# copia al servidor (ejemplo)
scp dist/k8s-manifests.tar.gz user@VM_IP:/home/user/

# en la VM: descomprime y aplica
tar -xzf k8s-manifests.tar.gz
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/deployment.yaml
```


