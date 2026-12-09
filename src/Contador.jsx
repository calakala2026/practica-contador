export const Contador = ({ valor = 5 }) => {

    const handleSaludo = () => {
        console.log(`El valor actual del contador es: ${valor}`);
    };

    return (
        <div>
            <h1>Contador</h1>
            <h2>El valor es: {valor}</h2>
            <button onClick={handleSaludo}>
                Ver valor en consola
            </button>
        </div>
    );
};
