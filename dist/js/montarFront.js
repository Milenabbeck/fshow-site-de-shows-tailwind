import { shows, capitais, estilos } from "./objetos.js";

const gridShows = document.querySelector('#grid-show');
shows.forEach(show => {
    gridShows.innerHTML += `
                <div class="border border-gray-400 rounded">
                    <img src="${show.banner}" alt="${show.banda}" class="w-full rounded-t-sm">
                    <div class="px-3 my-5">
                        <h3 class="text-2xl font-semibold text-center pb-5">${show.banda}</h3>
                        <div class="flex justify-between">
                            <p>Data: ${show.data}</p>
                            <p>Local: ${show.local}</p>
                        </div>
                        <a href=""
                            class="block w-full bg-indigo-900 py-2 my-7 text-white text-center rounded hover:bg-indigo-600 duration-500">Comprar
                            Ingressos</a>
                    </div>
                </div>`
});

const localShow = document.querySelector('#localShow');
const estiloMusical = document.querySelector('#estiloMusical');

capitais.forEach(capital => {
    localShow.innerHTML += `<option value="${capital}">${capital}</option>`
});

estilos.forEach(estilo => {
    estiloMusical.innerHTML += `<option value="${estilo}">${estilo}</option>`
});

document.querySelector('#formShows').addEventListener('submit', function(e){
    e.preventDefault();
    const tbody = document.querySelector('#historicoShows');
    const nome = document.querySelector('#nomeBanda').value;
    const dataShow = document.querySelector('#dataShow').value;
    const localShow = document.querySelector('#localShow').value;
    const estilo = document.querySelector('#estiloMusical').value;

    tbody.innerHTML += `
        <td class="text-center border border-gray-300 p-2">${nome}</td>
        <td class="text-center border border-gray-300 p-2">${dataShow}</td>
        <td class="text-center border border-gray-300 p-2">${localShow}</td>
        <td class="text-center border border-gray-300 p-2">${estilo}</td>
    `;

    this.reset();
});