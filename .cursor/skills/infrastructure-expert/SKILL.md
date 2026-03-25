---
name: tech-docker-infra
description: Especialista en contenedorización y orquestación con Docker y Docker Compose para stacks de Node.js (Next.js/NestJS).
---

# Docker & Infra Expert

## 🎯 Cuándo usar
- Configuración de entornos de desarrollo local con múltiples servicios.
- Creación de Dockerfiles optimizados para producción.
- Orquestación de bases de datos y servicios de caché.

## 🛠️ Instrucciones Técnicas
- **Multi-stage Build:** Usa builds de múltiples etapas para reducir el tamaño de las imágenes finales.
- **Docker Compose:** Define redes internas para que los servicios se comuniquen por nombre de servicio.
- **Persistencia:** Define volúmenes para servicios de base de datos (PostgreSQL, Redis, etc.).
- **Variables de Entorno:** Usa archivos `.env` y asegúrate de que el `docker-compose.yml` los cargue correctamente.

## 🚀 Mejores Prácticas
- Usa imágenes base ligeras (ej: `node:alpine`).
- No ejecutes procesos como `root` dentro del contenedor por seguridad.
- Configura el `healthcheck` en el compose para servicios críticos como la base de datos.