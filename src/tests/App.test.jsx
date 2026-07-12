import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('Pruebas Unitarias - Plataforma de Eventos Universitarios', () => {
  
  test('debe renderizar el título principal de la institución', () => {
    render(<App />);
    const tituloElement = screen.getByText(/Universidad - Eventos/i);
    expect(tituloElement).toBeInTheDocument();
  });

  test('debe mostrar la sección de gestión de eventos por defecto', () => {
    render(<App />);
    const seccionElement = screen.getByText(/Registrar Nuevo Evento/i);
    expect(seccionElement).toBeInTheDocument();
  });
});