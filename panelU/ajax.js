
cargarCategorias();
function cargarCategorias() {
    
    $.getJSON('../controlador/enrutadorCategoria.php?accion=lista', function (data) {
        let rows = '';
         let i=0;
         console.log(data);
        data.forEach(function (cat) {
            i=i+1;
            rows += `
                <tr>
                    <td>${i}</td>
                    <td>${cat.nombre_categoria}</td>
                    <td>${cat.descripcion}</td>
                    <td>
                        <button onclick="editar(${cat.id_categoria}, '${cat.nombre_categoria}', '${cat.descripcion}')">Editar</button>
                        <button onclick="eliminar(${cat.id_categoria})">Eliminar</button>
                    </td>
                </tr>`;
        });
        $('#tablaCategorias').html(rows);
    });
}

$(document).ready(function () {
    
    $('#categoria-form').submit(function (e) {
        e.preventDefault();
        $.post('../controlador/enrutadorCategoria.php?accion=crear', $(this).serialize(), function () {
             $('#categoria-form')[0].reset(); 
            Swal.fire({
        title: 'Categoria agregado!',
        text: `La Categoria ha sido agregado correctamente.`,
        icon: 'success',
        confirmButtonText: 'Aceptar'
    });
            cargarCategorias();
        }, 'json');
    });

    $('#formEdit').submit(function (e) {
        e.preventDefault();
        $.post('api/update.php', $(this).serialize(), function () {
            $('#formEdit')[0].reset();
            $('#editSection').hide();
            cargarCategorias();
        }, 'json');
    });
});

function eliminar(id) {
 Swal.fire({
            title: '¿Estás seguro?',
            text: 'Este producto será eliminado.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                




      $.post('../controlador/enrutadorCategoria.php?accion=eliminar', { id: id }, function () {
            cargarCategorias();
        }, 'json');

                Swal.fire({
                    title: '¡Producto eliminado!',
                    text: 'El producto ha sido eliminado correctamente.',
                    icon: 'error',
                    confirmButtonText: 'Aceptar'
                });
            }
        });

}


 function cargarCategoriasSelect() {

        $.getJSON('../controlador/enrutadorCategoria.php?accion=lista', 
            function (data) {
            const select = $('#id_categoria');
            select.empty(); // Limpiar opciones anteriores
            select.append('<option value="">Seleccione una categoría</option>');

            data.forEach(function (cat) {
                select.append(`<option value="${cat.id_categoria}">${cat.nombre_categoria}</option>`);
            });
        });
    }
 cargarCategoriasSelect();
   
function cargarMateriales() {
    $.getJSON('../controlador/enrutadorMaterial.php?accion=lista', function(data) {
        let rows = '';
        let i = 0;
        data.forEach(function(mat) {
            i++;
            rows += `
                <tr>
                    <td>${i}</td>
                    <td>${mat.titulo}</td>
                    <td>${mat.descripcion || ''}</td>
                    <td>${mat.formato || ''}</td>
                    <td>${parseFloat(mat.precio).toFixed(2)} Bs.</td>
                    <td>${mat.fecha_publicacion || ''}</td>
                    <td>${mat.nombre_categoria || 'Sin categoría'}</td> <!-- Mostrar categoría -->
                    <td>
                        ${mat.imagen ? `<img src="../${mat.imagen}" alt="${mat.titulo}" style="width:60px; height:auto;">` : 'Sin imagen'}
                    </td>
                    <td>
                        <button onclick="editarMaterial(${mat.id_material})">Editar</button>
                        <button onclick="eliminarMaterial(${mat.id_material})">Eliminar</button>
                    </td>
                </tr>
            `;
        });
        $('#tablaMateriales').html(rows);
    });
}

cargarMateriales();
