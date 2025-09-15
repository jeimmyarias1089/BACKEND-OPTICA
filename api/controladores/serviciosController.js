var serviciosModel = require(`../modelos/serviciosModel.js`).serviciosModel
var serviciosController = {}




serviciosController.Guardar                = function(request, response){


    var post = {
        nombre:request.body.nombre,
        codigo:request.body.codigo,
       
    }

    if(post.nombre == undefined || post.nombre == null || post.nombre == ""){
        response.json({state:false, mensaje:"El campo nombre es oblgatorio"})
        return false
    }

   
    if(post.codigo == undefined || post.codigo == null || post.codigo == ""){
        response.json({state:false, mensaje:"El campo codigo es oblgatorio"})
        return false
    }

    
 
    
    serviciosModel.ValidarCodigo(post,function(respuesta){
        if(respuesta.existe == `Si`){
            response.json({state:false,mensaje:"codigo ya existe intente con otro"})
        }
        else{
            serviciosModel.Guardar(post, function(respuesta){
                if(respuesta.state ==true){
                    response.json({state:true,mensaje:"Elemento Guardado Correcamente"})
  
                }
                else{
                    response.json({state:false,mensaje:"Se presento un error al almacenar"})
                }
            })
        }
    })
    
    

}

serviciosController.Listar                   = function(request, response){

    serviciosModel.Listar(null,function(respuesta){
        response.json({state:true, datos:respuesta.datos})  
    })
}
serviciosController.ListarId                   = function(request, response){
    
    var post ={
        _id:request.body._id
    }

    if(post._id == undefined || post._id == null || post._id == ""){
        response.json({state:false, mensaje:"El campo _id es oblgatorio"})
        return false
    }

    serviciosModel.ListarId(post,function(respuesta){
        response.json({state:true, datos:respuesta.datos})  
    })
}

serviciosController.Actualizar               = function(request,response){
    var post = {
        _id:request.body._id,
        nombre:request.body.nombre,
        
        
    }

    if(post._id == undefined || post._id == null || post._id == ""){
        response.json({state:false, mensaje:"El campo _id es oblgatorio"})
        return false
    }

    if(post.nombre == undefined || post.nombre == null || post.nombre == ""){
        response.json({state:false, mensaje:"El campo nombre es oblgatorio"})
        return false
    }


            
    serviciosModel.Actualizar(post, function(respuesta){
        response.json({state:true,mensaje:"Elemento actualizado correctamente"})
        return false
    })
        
}
serviciosController.Eliminar                 = function(request,response){
    var post = {
        _id:request.body._id,
    }

    if(post._id == undefined || post._id == null || post._id == ""){
        response.json({state:false, mensaje:"El campo _id es oblgatorio"})
        return false
    }


    serviciosModel.Eliminar(post, function(respuesta){
        
            response.json({state:true,mensaje:"Elemento Eliminado correctamente"})
            return false 
        
    })
    

}



module.exports.serviciosController = serviciosController