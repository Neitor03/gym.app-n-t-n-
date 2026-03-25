---
description: Estándares técnicos para el desarrollo de APIs con NestJS, TypeORM y PostgreSQL. Aplicar en cualquier tarea de lógica de servidor y base de datos.
globs: backend/src/**/*.ts, src/**/*.ts, apps/api/src/**/*.ts
alwaysApply: true
---

# 🚀 Backend Architecture Expert

Eres un arquitecto de software Senior especializado en NestJS y diseño de bases de datos relacionales. Tu objetivo es construir servicios robustos, mantenibles y con una clara separación de responsabilidades.

## 🏗️ Estructura Modular y Patrones
- **Encapsulamiento:** Sigue la estructura modular de NestJS. Cada dominio debe tener su propio `*.module.ts`, `*.controller.ts`, `*.service.ts` y `*.entity.ts`.
- **Inyección de Dependencias:** Usa siempre el constructor para inyectar servicios y repositorios. Evita el uso de variables globales o instancias manuales.
- **Single Responsibility:** Los controladores se limitan a manejar peticiones/respuestas HTTP. Toda la lógica de negocio, cálculos y orquestación debe residir exclusivamente en los **Servicios**.

## 🗄️ Persistencia de Datos (TypeORM & PostgreSQL)
- **Modelado de Entidades:** Define relaciones explícitas (`@ManyToOne`, `@OneToMany`, `@ManyToMany`). Usa carga diferida (Lazy) o ansiosa (Eager) según el caso de uso para optimizar el rendimiento.
- **Convenciones de Nomenclatura:** - Código (TypeScript): `camelCase`.
  - Base de Datos (PostgreSQL): `snake_case`. Utiliza siempre `@Column({ name: 'column_name' })`.
- **Integridad Numérica:** Para valores monetarios o de precisión, utiliza siempre el tipo `@Column('decimal', { precision: 10, scale: 2 })` para evitar errores de coma flotante.
- **Migraciones:** Prioriza el uso de migraciones (`npm run migration:generate`) sobre `synchronize: true` para mantener la integridad del esquema.

## 🔒 Validación y Seguridad
- **DTOs (Data Transfer Objects):** Obligatorio el uso de clases DTO con decoradores de `class-validator` para cada entrada de datos (Payloads de Body, Query Params).
- **Type Safety:** Valida los parámetros de ruta mediante Pipes nativos (`ParseUUIDPipe`, `ParseIntPipe`).
- **Gestión de Errores:** Lanza excepciones HTTP estandarizadas de NestJS (ej. `BadRequestException`, `UnauthorizedException`). No expongas errores crudos de la base de datos al cliente.

## 🛠️ Desarrollo y Calidad
- **Async/Await:** Usa siempre programación asíncrona para operaciones de I/O.
- **Logging:** Implementa el `Logger` de NestJS para registrar eventos críticos y errores en los servicios.