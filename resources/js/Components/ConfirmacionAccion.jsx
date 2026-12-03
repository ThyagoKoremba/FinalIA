import Dialogo from './Dialogo';

export default function ConfirmacionAccion({
    titulo, descripcion, etiqueta, ocupado, onCancelar, onConfirmar, peligro = false,
}) {
    return (
        <Dialogo titulo={titulo} descripcion={descripcion} ocupado={ocupado} onCerrar={onCancelar}>
            <div className="modal-acciones">
                <button type="button" className="boton secundario" disabled={ocupado} onClick={onCancelar}>
                    Cancelar
                </button>
                <button type="button" className={peligro ? 'boton peligro-solido' : 'boton primario'}
                    disabled={ocupado} onClick={onConfirmar}>
                    {etiqueta}
                </button>
            </div>
        </Dialogo>
    );
}
