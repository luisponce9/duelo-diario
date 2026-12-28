import { Card, Button } from "react-bootstrap";

const CardJuego = ({ juego, cargarResultado, tiempoRestante, estado_bloqueo }) => {
    const { id, nombre, logo, link } = juego

    return (
        <Card>
            <Card.Img
                variant="top"
                src={logo}
                alt={nombre}
                style={{
                    height: '200px',
                    objectFit: 'contain',
                    padding: '1rem'
                }}
            />

            <Card.Body className="d-flex flex-column text-center">
                <Card.Title>{nombre}</Card.Title>

                {tiempoRestante}

                <div className="d-flex g-2 mt-auto">
                    <Button
                        variant="outline-primary"
                        className="flex-fill"
                        href={estado_bloqueo ? undefined : link}
                        target="_blank"
                        rel="noopener noreferrer"
                        disabled={estado_bloqueo}>
                        Abrir
                    </Button>

                    <Button
                        variant="primary"
                        className="flex-fill"
                        onClick={() => cargarResultado(juego)}
                        disabled={estado_bloqueo}>
                        Cargar
                    </Button>
                </div>
            </Card.Body>
        </Card>
    )
}

export default CardJuego;