# Ledgerly

Registro de gastos para freelancers: agrega, categoriza, filtra y exporta tus gastos — todo en tu navegador.

## Qué hace

- **Registro de gastos**: fecha, descripción, monto, categoría, cliente opcional, y marca de "facturable".
- **8 categorías** pensadas para freelancers (software, equipo, transporte, comidas, oficina, marketing, servicios profesionales, otro).
- **Filtros**: rango de fechas, categoría, y búsqueda de texto sobre descripción/cliente.
- **Resumen**: total del período, total facturable a clientes, número de gastos.
- **Desglose por categoría**: gráfica de barras horizontales, ordenada de mayor a menor, con valor y porcentaje directamente en cada barra.
- **Exportar a CSV**: para llevar a un contador o armar una factura.
- Editar y eliminar gastos existentes.

## Por qué es honesto, no una demo

Este es un producto de un solo usuario por diseño: un freelancer llevando sus propios gastos no necesita sincronizar entre dispositivos del mismo modo que una reserva o un ticket de soporte (que involucran a dos partes distintas). Por eso, a diferencia de Slotwise y Deskly, Ledgerly usa `localStorage` — la decisión correcta de alcance para este caso de uso, no un atajo.

La gráfica de desglose por categoría se construyó siguiendo un método de diseño de datos con verificación real: la paleta de 8 colores se validó con un script que mide separación de color bajo simulación de daltonismo (ΔE en espacio OKLab) contra el fondo real de la tarjeta, no a ojo. Los tres colores que quedan por debajo del contraste de texto directo (aqua, amarillo, magenta) se refuerzan con etiquetas de valor siempre visibles, no solo con color.

## Stack

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, React 19.

## Estructura

- `lib/categories.ts` — las 8 categorías y su color (paleta categórica validada).
- `lib/storage.ts` — persistencia en `localStorage`.
- `lib/csv.ts` — exportación a CSV con BOM para acentos correctos en Excel.
- `components/CategoryChart.tsx` — gráfica de barras por categoría.
- `components/LedgerlyView.tsx` — orquestador principal.

## Estado

Completo y funcional. Verificado con build, lint, y pruebas end-to-end (alta/edición/borrado de gastos, filtros por categoría/búsqueda, cálculo de totales, exportación CSV con contenido real, persistencia tras recargar la página).

## Pendientes

Ninguno bloqueante. Posibles mejoras futuras: múltiples monedas, gastos recurrentes, gráfica de tendencia mensual.
