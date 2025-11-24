import { useState } from "react";
import api from "../api/api";

export default function AddProduct() {
  const [form, setForm] = useState({ name: "", price: 0, stock: 0, category: 1 });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("products/", form);
    window.location.href = "/products";
  };

  return (
    <div className="container mt-4">
      <h3>Agregar Producto</h3>

      <form className="col-4 mt-3" onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Nombre"
               onChange={e => setForm({...form, name: e.target.value})} />
        <input className="form-control mb-2" placeholder="Precio"
               onChange={e => setForm({...form, price: e.target.value})} />
        <input className="form-control mb-2" placeholder="Stock"
               onChange={e => setForm({...form, stock: e.target.value})} />

        <button className="btn btn-success w-100">Guardar</button>
      </form>
    </div>
  );
}
