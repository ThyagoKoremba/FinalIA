import { router } from '@inertiajs/react';
import Dialogo from './Dialogo';

export default function ModalFormulario({ titulo, volverA, ocupado, children }) {
    function cerrar() {
        if (!ocupado) {
            router.get(volverA, {}, { preserveScroll: true, preserveState: true, replace: true });
        }
    }

    return (
        <Dialogo titulo={titulo} ocupado={ocupado} onCerrar={cerrar}>
            {children(cerrar)}
        </Dialogo>
    );
}
