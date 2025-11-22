import { useEffect, useState } from "react";
import { useCarrito } from "../context/CarritoContext";
import { formatCurrency, formatNumber } from "../util/funciones";
import { CiCircleMinus, CiCirclePlus, CiCircleRemove } from "react-icons/ci";

const MostrarCarrito = () => {
    const { carrito, actualizarCantidad, eliminarDelCarrito } = useCarrito();
    const [total, setTotal] = useState(0);
    const [totalItems, setTotalItems] = useState(0);

    // Calcular total cada vez que cambia el carrito
    useEffect(() => {
        const suma = carrito.reduce((acc, item) => acc + (item.price * item.cantidad), 0);
        setTotal(suma);
        const items = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        setTotalItems(items);
    }, [carrito]);

  return (
    <div
      className="modal fade"
      id="mostrarCarrito"
      tabIndex={-1}
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-xl">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title fs-5" id="exampleModalLabel">
              Detalle de la Compra
            </h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body ">
            <table className="table table-bordered table-dark">
                <thead>
                    <tr className="text-center">
                        <th>Foto</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Cantidad</th>
                        <th>Total</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody className="table-group-divider">
                    {carrito.map((item) => (
                    <tr className="text-center">
                        <td><img src={item.thumbnail} alt={item.title} width={60} /></td>
                        <td>{item.title}</td>
                        <td>{formatCurrency(item.price)}</td>
                        <td>{item.cantidad}</td>
                        <td>{formatCurrency(item.cantidad * item.price)}</td>
                        <td>
                            <button 
                                title="Sumar un Producto"
                                className="btn fs-3 text-success me-2"
                                onClick={()=>{actualizarCantidad(item.id, item.cantidad +1)}}
                                >
                                <CiCirclePlus />
                            </button>
                            <button 
                                title="Restar un Producto"
                                className="btn fs-3 text-warning me-2"
                                onClick={()=>{actualizarCantidad(item.id, item.cantidad -1)}}
                                >
                                <CiCircleMinus />
                            </button>
                            <button 
                                title="Eliminar Producto"
                                className="btn fs-3 text-danger"
                                onClick={() => {eliminarDelCarrito(item.id)}}
                                >
                                <CiCircleRemove />
                            </button>
                        </td>
                    </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan={3} className="text-end fw-bold">Total: </td>
                        <td className="text-center fw-bold">{formatNumber(totalItems)}</td>
                        <td className="text-center fw-bold">{formatCurrency(total)}</td>
                    </tr>
                </tfoot>
            </table>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-danger"
              data-bs-dismiss="modal"
            >
              Close
            </button>
            <button type="button" className="btn btn-success">
              Comprar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MostrarCarrito;
