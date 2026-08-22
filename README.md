# 🌤️ Buscador de Clima - React + TypeScript

Aplicación web desarrollada con **React y TypeScript** que permite consultar información meteorológica a partir de una ciudad y un país.

## 📚 Objetivo

El objetivo de este proyecto es aprender a consumir APIs externas desde una aplicación React y trabajar de forma segura con los datos recibidos.

Durante el desarrollo estoy aplicando conceptos como:

* Consumo de APIs REST.
* Manejo de peticiones HTTP con Axios.
* Tipado de datos con TypeScript.
* Validación de respuestas de APIs.
* Custom Hooks.
* Variables de entorno.
* Formularios controlados.
* Componentización en React.

---

## 🚀 Tecnologías utilizadas

* React
* TypeScript
* Vite
* Axios
* Zod
* CSS Modules
* OpenWeather API

---

## ✨ Funcionalidades actuales

* Selección de ciudad.
* Selección de país.
* Validación de campos obligatorios.
* Consulta de coordenadas geográficas.
* Consulta de información meteorológica.
* Manejo de respuestas de la API.
* Validación de datos recibidos mediante Zod.

---

## 🧠 Conceptos aprendidos

### Consumo de APIs

Se utiliza **Axios** para realizar peticiones HTTP a la API de OpenWeather.

El proceso consiste en:

1. El usuario selecciona una ciudad y un país.
2. La aplicación consulta la API de geolocalización.
3. Se obtienen las coordenadas `lat` y `lon`.
4. Con estas coordenadas se consulta la información meteorológica.
5. La respuesta se valida antes de utilizar los datos.

---

### Custom Hook

La lógica relacionada con la consulta del clima está encapsulada en un Custom Hook:

```typescript
useWeather()
```

El hook se encarga de realizar las peticiones a la API y exponer la función:

```typescript
fetchWeather()
```

Esto permite separar la lógica de obtención de datos de la interfaz.

---

### Type Guard

Durante el desarrollo también estudié una alternativa para validar respuestas desconocidas utilizando **Type Guards** y **Type Predicates**.

```typescript
function isWeatherResponse(weather: unknown): weather is Weather
```

Posteriormente se decidió utilizar **Zod** para realizar la validación de los datos.

---

## 🔐 Variables de entorno

La API Key de OpenWeather no se encuentra directamente escrita en el código.

Se utiliza una variable de entorno:

```env
VITE_API_KEY=tu_api_key
```

Esto permite mantener la configuración sensible fuera del código fuente.

> La API Key real no se incluye en el repositorio.

---

## 💡 Aprendizajes

Este proyecto forma parte de mi proceso de aprendizaje autodidacta en **React + TypeScript**.

Los principales conceptos practicados hasta el momento son:

* React con TypeScript.
* Custom Hooks.
* Axios.
* Consumo de APIs REST.
* TypeScript avanzado.
* Type Guards.
* Type Predicates.
* Zod.
* CSS Modules.
* Variables de entorno.
* Manejo y validación de formularios.

---

## 👨‍💻 Autor

Proyecto desarrollado como parte de mi proceso de aprendizaje en React y TypeScript.

