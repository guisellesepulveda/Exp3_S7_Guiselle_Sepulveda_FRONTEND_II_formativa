import { render, screen, fireEvent } from '@testing-library/react';
import FlightCard from '../components/FlightCard';

describe('FlightCard', () => {
    const vueloDisponible = {
        id: 'fl-101',
        aerolinea: 'Latam Airlines',
        origen: 'Santiago (SCL)',
        salida: '2026-12-10T08:30:00',
        llegada: '2026-12-10T12:45:00',
        precio: 420,
        disponible: true,
        asientosDisponibles: 14,
    };

    test('muestra los datos del vuelo y llama a onSelect con el vuelo al hacer clic', () => {
        const onSelect = jest.fn();

        render(
            <FlightCard
                vuelo={vueloDisponible}
                selected={false}
                onSelect={onSelect}
            />
        );

        expect(screen.getByText(/Latam Airlines/i)).toBeInTheDocument();
        expect(screen.getByText(/Santiago \(SCL\)/i)).toBeInTheDocument();
        expect(screen.getByText(/14 asientos/i)).toBeInTheDocument();

        const boton = screen.getByRole('button', { name: /seleccionar vuelo/i });
        expect(boton).toBeEnabled();

        fireEvent.click(boton);
        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(onSelect).toHaveBeenCalledWith(vueloDisponible);
    });

    test('muestra el estado seleccionado cuando selected es true', () => {
        const { container } = render(
            <FlightCard
                vuelo={vueloDisponible}
                selected={true}
                onSelect={jest.fn()}
            />
        );

        expect(screen.getByRole('button', { name: /seleccionado ✓/i })).toBeInTheDocument();
        expect(container.querySelector('article')).toHaveClass('card-selected');
    });

    test('deshabilita el botón y muestra "Sin asientos" cuando no está disponible', () => {
        const onSelect = jest.fn();
        const vueloAgotado = {
            ...vueloDisponible,
            disponible: false,
            asientosDisponibles: 0,
        };

        render(
            <FlightCard
                vuelo={vueloAgotado}
                selected={false}
                onSelect={onSelect}
            />
        );

        const boton = screen.getByRole('button', { name: /sin asientos/i });
        expect(boton).toBeDisabled();

        fireEvent.click(boton);
        expect(onSelect).not.toHaveBeenCalled();
    });
});