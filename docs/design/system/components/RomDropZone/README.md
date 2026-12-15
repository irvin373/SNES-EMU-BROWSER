# RomDropZone

The whole screen, while no game runs, accepts a dropped ROM. It shows the "Sin señal" OSD and a file picker button.

- **States:** idle ("Sin señal"), drag-over (`dropzone--over`, OSD "Suelta para jugar"), loading (OSD "Cargando").
- **Accepts:** one file, `.sfc` or `.smc`. Anything else shows the `Osd` error "Archivo no válido".
- **Copy (idle):** title "Sin señal"; text "Arrastra tu ROM a la pantalla"; button "Elegir ROM"; hint "Archivos .sfc o .smc. El ROM no sale de tu equipo."
- **Keyboard:** the "Elegir ROM" button is the keyboard path; drag-and-drop is an extra.
- **Caller provides:** `onFile(file)`.
- **Do not:** upload the file anywhere, or accept several files.
