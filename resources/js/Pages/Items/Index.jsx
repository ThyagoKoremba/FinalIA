import { Link } from '@inertiajs/react';
import AccionesRegistro from '../../Components/AccionesRegistro';
import CatalogoLayout from '../../Components/CatalogoLayout';
import Formulario from './Formulario';

const formatoCantidad = new Intl.NumberFormat('es-AR');

const formatoPrecio = new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export default function Index({ items, formulario }) {
    const pagina = items.current_page;
    const consulta = pagina > 1 ? `?page=${pagina}` : '';

    return (
        <CatalogoLayout seccion="items" titulo="Inventario"
            accion={<Link className="boton primario" href={`/items/create${consulta}`} preserveScroll preserveState aria-haspopup="dialog">Nuevo ítem</Link>}>
            {items.data.length === 0 ? (
                <div className="panel vacio">
                    <h2>Todavía no hay ítems</h2>
                    <p>Registrá un componente para incorporarlo al inventario.</p>
                </div>
            ) : (
                <div className="panel tabla">
                    <table aria-label="Ítems">
                        <thead>
                            <tr>
                                <th scope="col">Descripción</th>
                                <th scope="col">Categoría</th>
                                <th scope="col" className="precio">Precio</th>
                                <th scope="col" className="cantidad">Cantidad</th>
                                <th scope="col">Estado</th>
                                <th scope="col" className="acciones-cabecera">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.data.map((item) => (
                                <tr key={item.id}>
                                    <th scope="row">{item.descripcion}</th>
                                    <td>{item.categoria.descripcion}</td>
                                    <td className="precio">{formatoPrecio.format(item.precio)}</td>
                                    <td className="cantidad">{formatoCantidad.format(item.cantidad)}</td>
                                    <td>
                                        <span className={item.sn_activo ? 'estado estado-activo' : 'estado estado-inactivo'}>
                                            {item.sn_activo ? 'Activo' : 'Inactivo'}
                                        </span>
                                    </td>
                                    <td>
                                        <AccionesRegistro ruta={`/items/${item.id}`} tipo="ítem"
                                            descripcion={item.descripcion} activo={item.sn_activo} pagina={pagina} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {items.last_page > 1 && (
                <nav className="paginacion" aria-label="Páginas del inventario">
                    {items.prev_page_url ? (
                        <Link className="boton secundario" href={items.prev_page_url} rel="prev">Anterior</Link>
                    ) : (
                        <button className="boton secundario" type="button" disabled>Anterior</button>
                    )}
                    <span aria-live="polite">Página {pagina} de {items.last_page}</span>
                    {items.next_page_url ? (
                        <Link className="boton secundario" href={items.next_page_url} rel="next">Siguiente</Link>
                    ) : (
                        <button className="boton secundario" type="button" disabled>Siguiente</button>
                    )}
                </nav>
            )}
            {formulario && <Formulario key={formulario.item?.id ?? 'nuevo'} pagina={pagina} {...formulario} />}
        </CatalogoLayout>
    );
}
