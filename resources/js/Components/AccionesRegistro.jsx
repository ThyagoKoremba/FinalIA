import { Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import ConfirmacionAccion from './ConfirmacionAccion';

export default function AccionesRegistro({ ruta, tipo, descripcion, activo = true, pagina = 1 }) {
    const [confirmando, setConfirmando] = useState(false);
    const solicitud = useForm({});
    const etiqueta = activo ? 'Dar de baja' : 'Activar';
    const consulta = pagina > 1 ? `?page=${pagina}` : '';

    function cerrar() {
        setConfirmando(false);
    }

    function confirmar() {
        const opciones = { preserveScroll: true, onSuccess: cerrar };

        if (activo) {
            solicitud.delete(`${ruta}${consulta}`, opciones);
        } else {
            solicitud.patch(`${ruta}/activar${consulta}`, opciones);
        }
    }

    return (
        <>
            <div className="acciones">
                {activo && (
                    <Link href={`${ruta}/edit${consulta}`} className="boton secundario" preserveScroll preserveState
                        aria-haspopup="dialog" aria-label={`Editar ${descripcion}`}>
                        Editar
                    </Link>
                )}
                <button type="button" className={activo ? 'boton peligro' : 'boton secundario'}
                    aria-haspopup="dialog" aria-label={`${etiqueta} ${descripcion}`}
                    onClick={() => setConfirmando(true)}>
                    {etiqueta}
                </button>
            </div>
            {confirmando && (
                <ConfirmacionAccion titulo={`¿${etiqueta} ${tipo}?`}
                    descripcion={`«${descripcion}» pasará a estado ${activo ? 'inactivo' : 'activo'}.`}
                    etiqueta={activo ? 'Confirmar baja' : 'Confirmar activación'}
                    peligro={activo} ocupado={solicitud.processing}
                    onCancelar={cerrar} onConfirmar={confirmar} />
            )}
        </>
    );
}
