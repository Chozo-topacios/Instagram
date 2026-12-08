# TEMA-24 · 3 errores que causaron la filtración de Rakuten (empresas)

**Duración:** 37.7 s · **Formato:** `top3` · **Tema visual:** `terminal` · **Subtítulos:** `caja` · **Transición:** `glitch` · **Marca:** `@brechainvisible` + Agente Sombra

Archivos: `reel.mp4` (listo para subir) · `voz.mp3` · `subtitulos.srt` · `reel.html` (vista con ▶) · `reel.json` (fuente editable)

## Guion y escenas
| Tiempo | Escena | Voz en off / subtítulo |
|---|---|---|
| 0:00–0:05 | `titular` (peligro) | En esta filtración, el error no fue el hacker. Fueron tres decisiones internas. |
| 0:05–0:09 | `contador` (peligro) | En Rakuten Securities pasaron veinte días entre la intrusión y la detección. |
| 0:10–0:20 | `top` (peligro) | Tres: datos reales de clientes en el entorno de pruebas. Dos: tráfico que podía saltarse el firewall web. Uno: menos vigilancia en pruebas que en producción. |
| 0:20–0:25 | `agente` · lupa (peligro) | Por ahí entró una inyección SQL a una API de pruebas. |
| 0:25–0:33 | `checklist` (calma) | Uno: enmascara los datos de pruebas. Dos: que todo el tráfico pase por el WAF. Tres: vigila pruebas igual que producción. |
| 0:34–0:36 | `cta` · agente guino (calma) | Mándaselo a tu equipo de TI. |

## Texto de la publicación (copiar y pegar)
```
🏢 PARA EMPRESAS · En la filtración de Rakuten, el error no fue el hacker. Fueron 3 decisiones internas.

⏱️ 20 días entre la intrusión (27-oct) y la detección (16-nov). Resultado: unos 4,4 millones de registros.

Los 3 errores, según el informe de la empresa (4-dic-2026):
3️⃣ Datos reales de clientes en el entorno de pruebas, sin enmascarar y sin la aprobación exigida
2️⃣ Tráfico que podía saltarse el WAF (el servidor aceptaba conexiones directas)
1️⃣ Menos vigilancia en pruebas que en producción
Por ahí entró una inyección SQL a una API de pruebas.

✅ Revisa hoy en tu empresa:
• Enmascara los datos de pruebas (o usa datos sintéticos)
• Que todo el tráfico pase por el WAF: bloquea el acceso directo al origen
• Vigila pruebas con las mismas alertas y registros que producción

📤 Mándaselo a tu equipo de TI y 🔖 guárdalo para la próxima auditoría.

🕵️ Agente Sombra · @brechainvisible

#ciberseguridad #empresas #WAF #sqlinjection #devsecops #respuestaaincidentes #seguridadinformatica #CISO #TI #brechainvisible
```

**Portada sugerida:** `3 errores que te van a filtrar 🏢`

## Fuentes
- [eSecurity Planet – Rakuten Securities says hackers stole customer data used in a test (dic-2026)](https://www.esecurityplanet.com/threats/news-rakuten-securities-data-breach-apac-japan/)
- [SBBIT (Japón) – Causas del incidente: WAF y datos sin máscara en el entorno de pruebas](https://www.sbbit.jp/article/fj/189035)
- [Have I Been Pwned (servicio gratuito)](https://haveibeenpwned.com/)
