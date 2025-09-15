var usuariosController = require(`./api/controladores/usuariosController.js`).usuariosController

app.post(`/usuarios/Registrar`,function(request, response){
    usuariosController.Registrar(request,response)    
})

app.post(`/usuarios/Guardar`,function(request, response){
    usuariosController.Guardar(request,response)    
})

app.get(`/usuarios/Listar`, function(request, response){
   usuariosController.Listar(request,response)
})

app.post(`/usuarios/ListarId`, function(request, response){
    usuariosController.ListarId(request,response)
 })

app.put(`/usuarios/Actualizar`, function(request, response){
    usuariosController.Actualizar(request,response)
})

app.post(`/usuarios/Eliminar`, function(request, response){
    usuariosController.Eliminar(request,response)
})

app.post(`/usuarios/Login`, function(request, response){
    usuariosController.Login(request,response)
})

app.post(`/usuarios/activar`, function(request, response){
   usuariosController.activar(request,response)
})

app.post(`/usuarios/solicitarcodigo`, function(request, response){
    usuariosController.solicitarcodigo(request,response)
})












var productosController = require(`./api/controladores/productosController.js`).productosController



app.post(`/productos/Guardar`,function(request, response){
    productosController.Guardar(request,response)    
})
app.get(`/productos/Listar`, function(request, response){
   productosController.Listar(request,response)
})
app.post(`/productos/ListarId`, function(request, response){
    productosController.ListarId(request,response)
 })
app.put(`/productos/Actualizar`, function(request, response){
    productosController.Actualizar(request,response)
})
app.post(`/productos/Eliminar`, function(request, response){
    productosController.Eliminar(request,response)
})

var serviciosController = require(`./api/controladores/serviciosController.js`).serviciosController



app.post(`/servicios/Guardar`,function(request, response){
    serviciosController.Guardar(request,response)    
})
app.get(`/servicios/Listar`, function(request, response){
   serviciosController.Listar(request,response)
})
app.post(`/servicios/ListarId`, function(request, response){
    serviciosController.ListarId(request,response)
 })
app.put(`/servicios/Actualizar`, function(request, response){
    serviciosController.Actualizar(request,response)
})
app.post(`/servicios/Eliminar`, function(request, response){
    serviciosController.Eliminar(request,response)
})