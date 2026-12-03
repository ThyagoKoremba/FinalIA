import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import Campo from '../../Components/Campo';
import ConfirmacionAccion from '../../Components/ConfirmacionAccion';
import ModalFormulario from '../../Components/ModalFormulario';

export default function Formulario({ categoria }) {
    const { data, setData, errors, post, patch, processing } = useForm({
        descripcion: categoria?.descripcion ?? '',
        abreviatura: categoria?.abreviatura ?? '',
    });

    const [confirmando, setConfirmando] = useState(false);

    function guardar(event) {
        event.preventDefault();

        if (categoria) {
            setConfirmando(true);
        } else {
            post('/categorias', { preserveScroll: true });
        }
    }

    function confirmarEdicion() {
        patch(`/categorias/${categoria.id}`, {
            preserveScroll: true,
            onFinish: () => setConfirmando(false),
        });
    }

    return (
        <>
            <ModalFormulario titulo={categoria ? 'Editar categoría' : 'Nueva categoría'} volverA="/categorias" ocupado={processing}>
                {(cerrar) => (
                    <form className="formulario" onSubmit={guardar}>
                        <Campo id="descripcion" etiqueta="Descripción" error={errors.descripcion}>
                            <input id="descripcion" maxLength={100} required value={data.descripcion}
                                aria-invalid={Boolean(errors.descripcion)}
                                aria-describedby={errors.descripcion ? 'descripcion-error' : undefined}
                                onChange={(event) => setData('descripcion', event.target.value)} />
                        </Campo>
                        <Campo id="abreviatura" etiqueta="Abreviatura" error={errors.abreviatura}>
                            <input id="abreviatura" maxLength={12} required value={data.abreviatura}
                                aria-invalid={Boolean(errors.abreviatura)}
                                aria-describedby={errors.abreviatura ? 'abreviatura-error' : undefined}
                                onChange={(event) => setData('abreviatura', event.target.value)} />
                        </Campo>
                        <div className="acciones-formulario">
                            <button type="submit" className="boton primario" disabled={processing}>Guardar categoría</button>
                            <button type="button" className="boton secundario" disabled={processing} onClick={cerrar}>Cancelar</button>
                        </div>
                    </form>
                )}
            </ModalFormulario>
            {confirmando && (
                <ConfirmacionAccion titulo="¿Guardar los cambios?"
                    descripcion={`Se actualizará la categoría «${categoria.descripcion}».`}
                    etiqueta="Confirmar cambios" ocupado={processing}
                    onCancelar={() => setConfirmando(false)} onConfirmar={confirmarEdicion} />
            )}
        </>
    );
}
