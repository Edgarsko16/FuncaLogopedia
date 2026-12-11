# Piloto interno M-16

Sirve la raíz solo en local con `node tools/serve.mjs . 5174` y abre `http://127.0.0.1:5174/recursos/m16-trabajo/`. La compilación de producción sirve `public/` y deja fuera todo el piloto.

Decisión definitiva: se conservan Helena, Laura y Pablo como voces preferentes del dispositivo. Piper se percibió poco natural y Kokoro con un acento ajeno al buscado. Se descartan ambos, las grabaciones propias y los servicios de pago. El comparador presenta Helena, Laura y Pablo por separado. Los WAV neuronales se conservan como evidencia interna y la propuesta de banco pregenerado queda archivada.

- **Dispositivo:** habla mediante el navegador. En este equipo se enumeraron Microsoft Helena, Laura y Pablo, `es-ES`, locales. Velocidad 0,82. La página lee el catálogo del equipo de escucha. Esta variante no exporta las voces ni crea archivos.
- **Piper:** DaveFX, `es_ES-davefx-medium`, ejecutor oficial `piper-tts==1.9.0` en CPU. Longitud 1,22, ruido 0,667 y ancho de ruido 0,8. SHA-256 del ONNX `d2c9224e122321aac3c33343957fff4d0f465226cb74c66b0f520ca3f8c0dd07`. El ejecutor antiguo de Windows rechazó su mapa de fonemas. [Tarjeta del modelo](https://huggingface.co/rhasspy/piper-voices/raw/main/es/es_ES/davefx/medium/MODEL_CARD)
- **Kokoro:** Dora, `ef_dora`, español `es`, Kokoro-82M v1.0, paquete `kokoro==0.9.4`, velocidad 0,82 y ejecución en CPU. Revisión consultada de los pesos `f3ff3571791e39611d31c381e3a41a3af07b4987`. [Modelo y procedencia](https://huggingface.co/hexgrad/Kokoro-82M) · [Catálogo de voces](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)

Ejecuta `generar-piper.py <ruta al ONNX>` o `generar-kokoro.py` en un entorno Python 3.12 con sus dependencias. Kokoro requiere además `soundfile` y el frontend fonético español de Misaki. Ejecuta `node recursos/m16-trabajo/igualar-nivel.cjs piper` o `kokoro` después de regenerar cada grupo. El ajuste aplica una ganancia lineal por clip según RMS activo de referencia de −20 dBFS y un techo de pico de −2 dBFS. Sin compresión, ecualización ni limitador. El motor de voz del navegador tiene nivel propio. Ajusta el volumen de escucha antes de comparar.

## Licencias y selección

DaveFX documenta un corpus CC0 y es el primer candidato para archivos públicos. El motor moderno lleva GPL, separada de la licencia de los datos. Kokoro publica sus pesos con Apache 2.0 y documenta Dora en el catálogo. Queda por confirmar un permiso del corpus o de la voz para la distribución pública de esas muestras. Los WAV permanecen ignorados por Git. Hace falta registrar la decisión sobre derechos para la voz elegida antes de incorporarla a `public/voices/`. [Licencias de Piper](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)

Compara primero «taza/casa» y «moto/foto», luego dígitos, secuencias e instrucciones largas. Anota por separado naturalidad, comprensión a la primera y confusiones de contraste. La ficha de Kokoro advierte que puede rendir peor en emisiones muy cortas, por lo que su naturalidad en una frase no sustituye la prueba con palabras aisladas. [Ficha de voces de Kokoro](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)

Verificación técnica local: Chrome decodificó los 19 WAV de cada motor. Tras la igualación y el remuestreo del navegador, los picos máximos medidos fueron −5,03 dBFS (Piper) y −1,93 dBFS (Kokoro). Esta medición comprueba margen digital, mientras la articulación y el equilibrio percibido quedan para la escucha.

## Banco futuro

- `datos/voces.json` registraría voces, licencias y versiones, y enlazaría cada audio a un ID de concepto de `datos/estimulos.json` o a un ID estable de ejercicio. El texto exacto, el motor, la voz, los parámetros y la revisión clínica forman parte del registro.
- `tools/voices/` extraería el repertorio, resolvería etiquetas como hace la aplicación y generaría solo entradas nuevas o cuyo hash de texto y parámetros haya cambiado. Validaría cobertura, duplicados, duración, pico, fichero y licencia antes de actualizar el manifiesto.
- `public/voices/` contendría solo archivos aprobados. `docs/licencias/` guardaría procedencia y condiciones. Las locuciones completas de Comprensión, Identificación y los recorridos fijos conservan la prosodia. Los dígitos y palabras de memoria se ensamblan con las pausas de la actividad. Se conservan los maestros WAV fuera de la web hasta acordar formato de publicación.
