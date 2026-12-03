import { useId, useLayoutEffect, useRef } from 'react';

export default function Dialogo({ titulo, descripcion, onCerrar, ocupado, children }) {
    const dialogo = useRef(null);
    const tituloId = useId();
    const descripcionId = useId();

    useLayoutEffect(() => {
        const elemento = dialogo.current;
        elemento.showModal();

        return () => elemento.close();
    }, []);

    function cancelar(event) {
        event.preventDefault();

        if (!ocupado) {
            onCerrar();
        }
    }

    return (
        <dialog ref={dialogo} className="modal-formulario" aria-labelledby={tituloId}
            aria-describedby={descripcion ? descripcionId : undefined} onCancel={cancelar}>
            <div className="modal-cabecera">
                <h2 id={tituloId}>{titulo}</h2>
                <button type="button" className="boton secundario modal-cerrar" aria-label="Cerrar"
                    disabled={ocupado} onClick={onCerrar}>×</button>
            </div>
            {descripcion && <p className="modal-descripcion" id={descripcionId}>{descripcion}</p>}
            {children}
        </dialog>
    );
}
