import { Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import Campo from '../../Components/Campo';
import ConfirmacionAccion from '../../Components/ConfirmacionAccion';
import ModalFormulario from '../../Components/ModalFormulario';

export default function Formulario({ item, categorias, pagina }) {
    const consulta = pagina > 1 ? `?page=${pagina}` : '';
    const { data, setData, errors, post, patch, processing } = useForm({
        descripcion: item?.descripcion ?? '',
        precio: item?.precio ?? '',
        cantidad: item?.cantidad ?? 0,
        id_categoria: item ? String(item.id_categoria) : '',
    });

    const [confirmando, setConfirmando] = useState(false);

    function guardar(event) {
        event.preventDefault();

        if (item) {
            setConfirmando(true);
        } else {
            post(`/items${consulta}`, { preserveScroll: true });
        }
    }

    function confirmarEdicion() {
        patch(`/items/${item.id}${consulta}`, {
            preserveScroll: true,
            onFinish: () => setConfirmando(false),
        });
    }

    return (
        <>
            <ModalFormulario titulo={item ? 'Editar ítem' : 'Nuevo ítem'} volverA={`/items${consulta}`} ocupado={processing}>
                {(cerrar) => categorias.length === 0 ? (
                    <div className="vacio">
                        <p>Primero necesitás una categoría activa.</p>
                        <Link className="boton primario" href="/categorias/create">Nueva categoría</Link>
                        <button type="button" className="boton secundario" onClick={cerrar}>Cancelar</button>
                    </div>
                ) : (
                    <form className="formulario" onSubmit={guardar}>
                        <Campo id="descripcion" etiqueta="Descripción" error={errors.descripcion}>
                            <input id="descripcion" maxLength={150} required value={data.descripcion}
                                aria-invalid={Boolean(errors.descripcion)}
                                aria-describedby={errors.descripcion ? 'descripcion-error' : undefined}
                                onChange={(event) => setData('descripcion', event.target.value)} />
                        </Campo>
                        <div className="campos-en-fila">
                            <Campo id="precio" etiqueta="Precio" error={errors.precio}>
                                <input id="precio" type="number" inputMode="decimal" step="0.01"
                                    min="0" max="9999999999.99" required value={data.precio}
                                    aria-invalid={Boolean(errors.precio)}
                                    aria-describedby={errors.precio ? 'precio-error' : undefined}
                                    onChange={(event) => setData('precio', event.target.value)} />
                            </Campo>
                            <Campo id="cantidad" etiqueta="Cantidad" error={errors.cantidad}>
                                <input id="cantidad" type="number" inputMode="numeric" step="1"
                                    min="0" max="4294967295" required value={data.cantidad}
                                    aria-invalid={Boolean(errors.cantidad)}
                                    aria-describedby={errors.cantidad ? 'cantidad-error' : undefined}
                                    onChange={(event) => setData('cantidad', event.target.value)} />
                            </Campo>
                        </div>
                        <Campo id="id_categoria" etiqueta="Categoría" error={errors.id_categoria}>
                            <select id="id_categoria" required value={data.id_categoria}
                                aria-invalid={Boolean(errors.id_categoria)}
                                aria-describedby={errors.id_categoria ? 'id_categoria-error' : undefined}
                                onChange={(event) => setData('id_categoria', event.target.value)}>
                                <option value="">Seleccioná una categoría</option>
                                {categorias.map((categoria) => (
                                    <option key={categoria.id} value={categoria.id}>
                                        {categoria.descripcion}{!categoria.sn_activo && ' (inactiva)'}
                                    </option>
                                ))}
                            </select>
                        </Campo>
                        <div className="acciones-formulario">
                            <button type="submit" className="boton primario" disabled={processing}>Guardar ítem</button>
                            <button type="button" className="boton secundario" disabled={processing} onClick={cerrar}>Cancelar</button>
                        </div>
                    </form>
                )}
            </ModalFormulario>
            {confirmando && (
                <ConfirmacionAccion titulo="¿Guardar los cambios?"
                    descripcion={`Se actualizará el ítem «${item.descripcion}».`}
                    etiqueta="Confirmar cambios" ocupado={processing}
                    onCancelar={() => setConfirmando(false)} onConfirmar={confirmarEdicion} />
            )}
        </>
    );
}
