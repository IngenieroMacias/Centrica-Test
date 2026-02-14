# 🧪 TestLab - Prueba Técnica Frontend Engineer

[![Angular](https://img.shields.io/badge/Angular-21.1.3-red.svg?logo=angular)](https://angular.dev/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8.0-blue.svg?logo=reactivex)](https://rxjs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue.svg?logo=typescript)](https://www.typescriptlang.org/)
[![Angular Material](https://img.shields.io/badge/Angular_Material-21.1.4-orange.svg?logo=angular)](https://material.angular.io/)
[![Vitest](https://img.shields.io/badge/Vitest-4.0.8-green.svg?logo=vite)](https://vitest.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Arquitectura limpia con patrón Facade + Signals**: Lógica compleja encapsulada en servicios, componentes 100% presentacionales.

---

## 📋 Tabla de Contenidos

- [👨‍💻 Autor](#-autor)
- [📋 Descripción del Proyecto](#-descripción-del-proyecto)
- [🏗️ Arquitectura Destacada](#️-arquitectura-destacada-facade--signals)
- [🎨 Metodología BEM](#-metodología-bem-block-element-modifier)
- [🧼 Clean Code Principles](#-clean-code-principles)
- [🔧 Pipes Personalizados](#-pipes-personalizados)
- [📦 Dependencias del Proyecto](#-dependencias-del-proyecto)
- [🚀 Instalación y Uso](#-instalación-y-uso)
- [🎯 Ejercicios Implementados](#-ejercicios-implementados)
- [📁 Estructura del Proyecto](#-estructura-del-proyecto)
- [📊 Beneficios Arquitectónicos](#-beneficios-arquitectónicos)
- [💬 Testimonio del Autor](#-testimonio-del-autor)

---

## 👨‍💻 Autor

**Edward Macias Gil**  
Senior Angular Developer | Especialista en arquitecturas reactivas y código mantenible  
📍 Medellín, Colombia | 🌐 Remoto global  
🔗 [Portfolio](https://www.codeliteacademi.com)

---

## 📋 Descripción del Proyecto

TestLab es una prueba técnica profesional que demuestra dominio avanzado en múltiples áreas del desarrollo frontend moderno:

- ✨ **Patrón Facade con Signals**: Abstracción de lógica compleja en servicios, dejando componentes puros para representación visual
- 🧠 **Programación Reactiva**: RxJS avanzado con patrones de optimización (debounce, switchMap, distinctUntilChanged)
- ⚡ **Angular Signals (v17+)**: Gestión de estado moderna sin necesidad de NgRx
- 🎨 **UI/UX Profesional**: Angular Material + SweetAlert2 para experiencias de usuario premium
- 🧪 **Testing Moderno**: Vitest para tests rápidos y confiables
- 📐 **Clean Code**: Principios SOLID, DRY, KISS aplicados consistentemente
- 🎯 **Metodología BEM**: CSS organizado, mantenible y sin conflictos
- 🔧 **Pipes Personalizados**: Transformaciones reutilizables para formateo de datos


## 🏗️ Arquitectura Destacada: Facade + Signals

### Principio de Separación de Concerns

Esta arquitectura sigue el principio fundamental de separación de responsabilidades: los componentes se encargan exclusivamente de la presentación visual, mientras que toda la lógica de negocio reside en servicios facade.


# En caso de Error: "peer dependencies conflict"
# SOLUCIÓN: Siempre usar --legacy-peer-deps con Angular 21
npm install --legacy-peer-deps

# En caso de Error:  "Cannot find module '@angular/core'"
# SOLUCIÓN: Reinstalar node_modules
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

# En caso de Error:  "Vitest not found"
# SOLUCIÓN: Instalar dev dependencies
npm install --legacy-peer-deps --include=dev

# En caso de Error: "Port 4200 already in use"
# SOLUCIÓN: Usar puerto diferente
ng serve --port 4201

