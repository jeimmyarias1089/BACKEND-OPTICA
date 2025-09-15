var serviciosModel = {}
const mongoose = require(`mongoose`)
var Schema = mongoose.Schema


var serviciosSchema = new Schema({
    nombre:String,
    codigo:String    
})

const Mymodel =mongoose.model("servicios",serviciosSchema)


serviciosModel.ValidarCodigo = function(post,callback){

   
    Mymodel.findOne({codigo:post.codigo}).then((respuesta) =>{
        if(respuesta ==null){
            return callback({existe:`No`})   
        }
        else{
            return callback({existe:`Si`}) 
        }
    })
        
        
}




serviciosModel.Guardar = function (post, callback){

    const instancia = new Mymodel
    instancia.nombre = post.nombre
    instancia.codigo = post.codigo
    
    
    

    instancia.save().then((respuesta) => {
        console.log(respuesta)
        return callback({state:true})
    }).catch((error) => {
        console.log(error)
        return callback({state:false})
    })

}


serviciosModel.Listar = function(post, callback){
    Mymodel.find({},{}).then((respuesta) => {
        return callback({datos:respuesta})   
    })
   
}

serviciosModel.ListarId = function(post, callback){
    Mymodel.find({_id:post._id},{}).then((respuesta) => {
        return callback({datos:respuesta})   
    })
   
}

serviciosModel.Actualizar = function(post,callback){


    Mymodel.findOneAndUpdate({_id:post._id},
        {
            nombre:post.nombre,
            
        }
    ).then((respuesta) => {
        return callback({state:true})
    }).catch((error) =>{
        console.log(error)
    })


}


serviciosModel.Eliminar = function(post, callback){

    Mymodel.deleteOne({_id:post._id}).then((respuesta) => {
        return callback({state:true})
    }).catch((error) => {
        console.log(error)
    })

}


module.exports.serviciosModel = serviciosModel