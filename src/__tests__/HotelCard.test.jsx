import { render, screen, fireEvent } from '@testing-library/react';
import HotelCard from '../components/HotelCard';

describe('HotelCard', () => {
    const hotelDisponible = {
        id: 'ht-201',
        nombre: 'Hôtel Montmartre',
        estrellas: 4,
        desde: '2026-12-01',
        hasta: '2027-01-10',
        precioPorNoche: 140,
        disponible: true,
        habitacionesDisponibles: 11,
    };

    test('muestra los datos del hotel y ejecuta onSelect con el hotel al hacer clic', () => {
        const onSelect = jest.fn();

        render(
            <HotelCard
                hotel={hotelDisponible}
                selected={false}
                onSelect={onSelect}
            />
        );

        expect(screen.getByText(/Hôtel Montmartre/i)).toBeInTheDocument();
        expect(screen.getByText(/11 habitaciones/i)).toBeInTheDocument();

        const boton = screen.getByRole('button', { name: /seleccionar hotel/i });
        expect(boton).toBeEnabled();

        fireEvent.click(boton);
        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(onSelect).toHaveBeenCalledWith(hotelDisponible);
    });

    test('muestra el estado seleccionado cuando selected es true', () => {
        const { container } = render(
            <HotelCard
                hotel={hotelDisponible}
                selected={true}
                onSelect={jest.fn()}
            />
        );

        expect(screen.getByRole('button', { name: /seleccionado ✓/i })).toBeInTheDocument();
        expect(container.querySelector('article')).toHaveClass('card-selected');
    });

    test('deshabilita el botón y muestra "Sin habitaciones" cuando no está disponible', () => {
        const onSelect = jest.fn();
        const hotelAgotado = {
            ...hotelDisponible,
            disponible: false,
            habitacionesDisponibles: 0,
        };

        render(
            <HotelCard
                hotel={hotelAgotado}
                selected={false}
                onSelect={onSelect}
            />
        );

        const boton = screen.getByRole('button', { name: /sin habitaciones/i });
        expect(boton).toBeDisabled();

        fireEvent.click(boton);
        expect(onSelect).not.toHaveBeenCalled();
    });
});