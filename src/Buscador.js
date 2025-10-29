class Buscador {
    static resaltarCoincidencias(texto, termino) {
        if (!termino) return { resaltado: texto, cantidad: 0 };

        const terminoEscapado = Buscador.escapeRegExp(termino);
        const regex = new RegExp(`(${terminoEscapado})`, 'gi');
        const coincidencias = [...texto.matchAll(regex)];
        const cantidad = coincidencias.length;
        const resaltado = texto.replace(regex, `<mark>$1</mark>`);

        return { resaltado, cantidad };
    }

    static reemplazarCoincidencias(texto, termino, reemplazo) {
        if (!termino) return texto;

        const terminoEscapado = Buscador.escapeRegExp(termino);
        const regex = new RegExp(terminoEscapado, 'gi');
        const textoNuevo = texto.replace(regex, reemplazo);

        return textoNuevo;
    }

    static escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
}

export default Buscador;
