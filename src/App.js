import React, { useState } from 'react';

export default function App() {
  // Pestaña activa: 'eventos' o 'participantes'
  const [vistaActiva, setVistaActiva] = useState('eventos');
  const [busqueda, setBusqueda] = useState('');

  // Datos simulados (Mock data) requeridos para el Entregable 1
  const [eventos] = useState([
    { id: 1, titulo: 'Simposio de Inteligencia Artificial', tipo: 'Conferencia', fecha: '2026-08-15' },
    { id: 2, titulo: 'Taller de Desarrollo Web con React', tipo: 'Taller', fecha: '2026-09-02' }
  ]);

  return (
    <div>
      {/* Barra de navegación superior */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold" style={{ cursor: 'pointer' }} onClick={() => setVistaActiva('eventos')}>
            🏛️ Universidad - Eventos
          </span>
          <div className="navbar-nav">
            <button 
              className={`nav-link btn btn-link ${vistaActiva === 'eventos' ? 'active fw-bold text-white' : ''}`} 
              onClick={() => setVistaActiva('eventos')}
            >
              📅 Gestionar Eventos
            </button>
            <button 
              className={`nav-link btn btn-link ${vistaActiva === 'participantes' ? 'active fw-bold text-white' : ''}`} 
              onClick={() => setVistaActiva('participantes')}
            >
              👥 Participantes e Inscripciones
            </button>
          </div>
        </div>
      </nav>

      {/* Contenido dinámico según la pestaña seleccionada */}
      <div className="container">
        {vistaActiva === 'eventos' ? (
          <div className="row">
            {/* Formulario de Eventos */}
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-primary mb-3">Registrar Nuevo Evento</h5>
                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="mb-3">
                      <label className="form-label">Título del Evento</label>
                      <input type="text" className="form-control" placeholder="Ej. Congreso de Ciencia" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Tipo</label>
                      <select className="form-select">
                        <option>Conferencia</option>
                        <option>Taller</option>
                        <option>Seminario</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Fecha</label>
                      <input type="date" className="form-control" />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Guardar Evento</button>
                  </form>
                </div>
              </div>
            </div>

            {/* Tabla y Buscador de Eventos */}
            <div className="col-md-8">
              <div className="card shadow-sm p-4">
                <div className="d-flex justify-content-between align-items-center mb-3Google">
                  <h4 className="text-secondary m-0">Eventos Académicos</h4>
                  <input 
                    type="text" 
                    className="form-control w-50" 
                    placeholder="🔍 Buscar evento..." 
                    onChange={(e) => setBusqueda(e.target.value)}
                  />
                </div>
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-dark">
                      <tr>
                        <th>Título</th>
                        <th>Tipo</th>
                        <th>Fecha</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {eventos
                        .filter(ev => ev.titulo.toLowerCase().includes(busqueda.toLowerCase()))
                        .map(evento => (
                          <tr key={evento.id}>
                            <td className="fw-bold">{evento.titulo}</td>
                            <td><span className="badge bg-info text-dark">{evento.tipo}</span></td>
                            <td>{evento.fecha}</td>
                            <td>
                              <button className="btn btn-sm btn-warning me-2" title="Editar">✏️</button>
                              <button className="btn btn-sm btn-danger" title="Eliminar">🗑️</button>
                            </td>
                          </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Módulo de Participantes e Inscripciones */
          <div className="card shadow-sm p-4">
            <h3 className="text-primary mb-4">Gestión de Participantes e Inscripciones</h3>
            <div className="row">
              {/* Formulario de registro de participantes */}
              <div className="col-md-5 mb-4">
                <div className="border p-3 rounded bg-white">
                  <h5>Registrar e Inscribir Alumno/Docente</h5>
                  <hr />
                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="mb-3">
                      <label className="form-label">Nombre Completo</label>
                      <input type="text" className="form-control" placeholder="Juan Pérez" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Correo Institucional</label>
                      <input type="email" className="form-control" placeholder="juan.perez@universidad.edu" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Seleccionar Evento Académico</label>
                      <select className="form-select">
                        <option>Simposio de Inteligencia Artificial</option>
                        <option>Taller de Desarrollo Web con React</option>
                      </select>
                    </div>
                    <button className="btn btn-success w-100">Confirmar Inscripción</button>
                  </form>
                </div>
              </div>

              {/* Lista de participantes consultados */}
              <div className="col-md-7">
                <h5>Consulta de Participantes Inscritos</h5>
                <ul className="list-group">
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <strong>Carlos Mendoza (Estudiante)</strong> <br />
                      <small className="text-muted">carlos.mendoza@universidad.edu</small>
                    </div>
                    <span className="badge bg-secondary">Simposio IA</span>
                  </li>
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <strong>Dra. Ana Gómez (Docente)</strong> <br />
                      <small className="text-muted">ana.gomez@universidad.edu</small>
                    </div>
                    <span className="badge bg-secondary">Taller React</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}