import { Link } from '@inertiajs/react';
import AccionesRegistro from '../../Components/AccionesRegistro';
import CatalogoLayout from '../../Components/CatalogoLayout';
import Formulario from './Formulario';

export default function Index({ categorias, formulario }) {
    return (
        <CatalogoLayout seccion="categorias" titulo="Categorías"
            accion={<Link className="boton primario" href="/categorias/create" preserveScroll preserveState aria-haspopup="dialog">Nueva categoría</Link>}>
            {categorias.length === 0 ? (
                <div className="panel vacio">
                    <h2>Todavía no hay categorías</h2>
                    <p>Creá una categoría para empezar a registrar ítems.</p>
                </div>
            ) : (
                <div className="panel tabla">
                    <table aria-label="Categorías">
                        <thead>
                            <tr>
                                <th scope="col">Descripción</th>
                                <th scope="col">Abreviatura</th>
                                <th scope="col">Estado</th>
                                <th scope="col" className="acciones-cabecera">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categorias.map((categoria) => (
                                <tr key={categoria.id}>
                                    <th scope="row">{categoria.descripcion}</th>
                                    <td>{categoria.abreviatura}</td>
                                    <td>
                                        <span className={categoria.sn_activo ? 'estado estado-activo' : 'estado estado-inactivo'}>
                                            {categoria.sn_activo ? 'Activa' : 'Inactiva'}
                                        </span>
                                    </td>
                                    <td>
                                        {categoria.sn_activo && (
                                            <AccionesRegistro ruta={`/categorias/${categoria.id}`} tipo="categoría" descripcion={categoria.descripcion} />
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {formulario && <Formulario key={formulario.categoria?.id ?? 'nuevo'} {...formulario} />}
        </CatalogoLayout>
    );
}
